const e=`"""NumPy grader for public validation and private organizer scoring."""
import base64
import binascii
import os
import hashlib
import json
import re
from pathlib import Path

import numpy as np


VERSION = "pdtn-reading-v2"
PLACES = ["γραφείο", "σχολείο", "μουσείο", "εργαστήριο", "θέατρο", "γυμναστήριο", "δωμάτιο", "ιατρείο"]
WEIGHTS = {"easy": .10, "medium": .25, "hard": .35, "expert": .30}
TOKEN_RE = re.compile(r"\\w+", re.UNICODE)
MAX_BYTES = 1_000_000
# Measured on the released validation set with the locked seed-41 reference.
VALIDATION_REFERENCE_SCORE = 90.0
E, H, S, Q = 32, 48, 22, 20
PARAM_SHAPES = {
    "embedding.weight": lambda n: (n, E),
    "sentence_projection.weight": lambda n: (E, 16 * E),
    "sentence_projection.bias": lambda n: (E,),
    "encoder.weight_ih_l0": lambda n: (3 * H, 3 * E),
    "encoder.weight_hh_l0": lambda n: (3 * H, H),
    "encoder.bias_ih_l0": lambda n: (3 * H,),
    "encoder.bias_hh_l0": lambda n: (3 * H,),
    "head.weight": lambda n: (len(PLACES), H),
    "head.bias": lambda n: (len(PLACES),),
}


def load_weights(blob, vocab):
    if len(blob) >= MAX_BYTES:
        raise ValueError("Το student.json πρέπει να είναι μικρότερο από 1 MB.")
    payload = json.loads(blob.decode("utf-8"))
    digest = hashlib.sha256(json.dumps(vocab, sort_keys=True, ensure_ascii=False).encode()).hexdigest()
    if set(payload) != {"version", "vocab_sha256", "state_dict"} or payload["version"] != VERSION or payload["vocab_sha256"] != digest:
        raise ValueError("Λάθος έκδοση ή λεξιλόγιο.")
    state = payload["state_dict"]
    if not isinstance(state, dict) or set(state) != set(PARAM_SHAPES):
        raise ValueError("Η λίστα βαρών δεν ταιριάζει στη σταθερή αρχιτεκτονική.")
    weights = {}
    for name, expected in PARAM_SHAPES.items():
        try:
            # Reject strings, booleans and null, including values nested in matrices.
            values = np.asarray(state[name], dtype=object)
            if not all(type(x) in (int, float) for x in values.flat):
                raise ValueError("Μη αριθμητικό βάρος")
            a = np.asarray(state[name], dtype=np.float32)
        except (TypeError, ValueError, OverflowError) as exc:
            raise ValueError(f"Μη έγκυρο βάρος: {name}") from exc
        if a.shape != expected(len(vocab)) or not np.isfinite(a).all():
            raise ValueError(f"Λάθος σχήμα ή μη πεπερασμένο βάρος: {name}")
        weights[name] = a
    return weights


def encode(rows, vocab):
    x = np.zeros((len(rows), S, 16), dtype=np.int64)
    q = np.zeros((len(rows), Q), dtype=np.int64)
    lengths = np.empty(len(rows), dtype=np.int64)
    options = np.empty((len(rows), 4), dtype=np.int64)
    for i, row in enumerate(rows):
        sentences = [s for s in row["context"].split(".") if s.strip()]
        if not 1 <= len(sentences) <= S:
            raise ValueError("Invalid number of sentences")
        lengths[i] = len(sentences)
        for j, sentence in enumerate(sentences):
            words = TOKEN_RE.findall(sentence.lower())
            if len(words) > 16:
                raise ValueError("Sentence too long")
            x[i, j, :len(words)] = [vocab.get(w, 1) for w in words]
        words = TOKEN_RE.findall(row["question"].lower())
        if not 1 <= len(words) <= Q:
            raise ValueError("Invalid question length")
        q[i, :len(words)] = [vocab.get(w, 1) for w in words]
        if len(row["options"]) != 4 or len(set(row["options"])) != 4:
            raise ValueError("Invalid options")
        options[i] = [PLACES.index(p) for p in row["options"]]
    return x, q, lengths, options


def sigmoid(t):
    # PyTorch-compatible, numerically stable sigmoid (no SciPy dependency).
    positive = t >= 0
    e = np.exp(-np.abs(t))
    return np.where(positive, 1 / (1 + e), e / (1 + e))


def predict(rows, vocab, w, batch_size=128):
    x, q, lengths, options = encode(rows, vocab)
    preds = []
    for start in range(0, len(rows), batch_size):
        xx, qq, ll, oo = (a[start:start + batch_size] for a in (x, q, lengths, options))
        emb = w["embedding.weight"]
        # Some NumPy/BLAS builds emit spurious floating-point warnings in matmul.
        # We check the resulting logits explicitly and reject any nonfinite output.
        with np.errstate(all="ignore"):
            sentences = np.tanh(emb[xx].reshape(len(xx), S, 16 * E) @ w["sentence_projection.weight"].T + w["sentence_projection.bias"])
            question = (emb[qq] * (qq != 0)[..., None]).sum(axis=1) / np.maximum((qq != 0).sum(axis=1, keepdims=True), 1)
            question = np.broadcast_to(question[:, None, :], sentences.shape)
            inputs = np.concatenate((sentences, question, sentences * question), axis=-1)
            wi, wh = w["encoder.weight_ih_l0"], w["encoder.weight_hh_l0"]
            bi, bh = w["encoder.bias_ih_l0"], w["encoder.bias_hh_l0"]
            h = np.zeros((len(xx), H), dtype=np.float32)
            last = np.empty_like(h)
            for step in range(int(ll.max())):
                gi = inputs[:, step] @ wi.T + bi
                gh = h @ wh.T + bh
                r = sigmoid(gi[:, :H] + gh[:, :H])
                z = sigmoid(gi[:, H:2 * H] + gh[:, H:2 * H])
                n = np.tanh(gi[:, 2 * H:] + r * gh[:, 2 * H:])
                h = (1 - z) * n + z * h
                last[ll == step + 1] = h[ll == step + 1]
            logits = last @ w["head.weight"].T + w["head.bias"]
        if not np.isfinite(logits).all():
            raise ValueError("Τα βάρη οδήγησαν σε μη πεπερασμένες προβλέψεις.")
        preds.extend(np.argmax(np.take_along_axis(logits, oo, axis=1), axis=1).tolist())
    return preds




def _raw_score(weights, rows, vocab):
    predictions = predict(rows, vocab, weights)
    weighted = 0.0
    for group, weight in WEIGHTS.items():
        ids = [i for i, row in enumerate(rows) if row["group"] == group]
        if not ids:
            raise ValueError("Missing group " + group)
        weighted += weight * sum(predictions[i] == rows[i]["label"] for i in ids) / len(ids)
    return 100.0 * max(0.0, (weighted - 0.25) / 0.75)


VOCAB = json.loads(Path("vocab.json").read_text(encoding="utf-8"))


def evaluate(level_id, answer):
    if level_id not in ("validation", "krifo", "final"):
        return -1
    filename = "validation.jsonl" if level_id == "validation" else "hidden_test.jsonl"
    if not os.path.isfile(filename):
        return -1
    if level_id != "validation" and not os.path.isfile("H_reference_seed41.json"):
        return -1
    if not isinstance(answer, dict) and (not isinstance(answer, str) or not answer.strip()):
        if level_id == "validation":
            raise ValueError("Missing student.json")
        return 0
    try:
        blob = (
            json.dumps(answer, separators=(",", ":"), allow_nan=False).encode("utf-8")
            if isinstance(answer, dict)
            else base64.b64decode(answer, validate=True)
        )
        weights = load_weights(blob, VOCAB)
        rows = [json.loads(line) for line in Path(filename).read_text(encoding="utf-8").splitlines() if line.strip()]
        score = _raw_score(weights, rows, VOCAB)
        reference_score = VALIDATION_REFERENCE_SCORE
        if level_id != "validation":
            reference = load_weights(Path("H_reference_seed41.json").read_bytes(), VOCAB)
            reference_score = _raw_score(reference, rows, VOCAB)
            if reference_score <= 0:
                raise ValueError("Invalid reference score")
        score = min(100.0, 100.0 * score / reference_score)
        return round(score, 2)
    except (binascii.Error, ValueError, TypeError, KeyError, OverflowError,
            UnicodeDecodeError, IndexError, AssertionError) as exc:
        if level_id == "validation":
            raise ValueError("Invalid student.json or validation data") from exc
        return 0
`;export{e as default};
