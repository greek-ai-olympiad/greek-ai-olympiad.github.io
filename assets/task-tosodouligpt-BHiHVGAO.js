const e=`import base64
import json
import os

import numpy as np

# The answer is not a prediction but a set of weights: a LoRA adapter for ΤοσοδουλικοGPT (the
# released 10M Greek GPT, odychlapanis/tosodouliko-gpt), as JSON
#   {"<block>.<slot>": {"A": base64 float16 [in, r], "B": base64 float16 [r, out]}, ...}
# block 0..5, slot "attn" (320 -> 960, the attention's q/k/v projection) or "proj" (320 -> 320,
# its output projection). In every block the adapted slot computes W x + (x A) B.
# Any rank 1..16 per slot, any choice of slots, at most BUDGET floats in total; {} is the
# model as released. A malformed or over-budget adapter gets 0.
#
# Each question is «lemma + tag -> which of these eight forms?»: lexeis 300 questions on real
# UniMorph nouns and adjectives, fantastikes 10 worked examples on invented words, krifes 1,000 hidden questions
# on other invented words. The model with the
# adapter scores each candidate line «lemma tag form» by the log-probability of the form and the
# newline after it, and answers with the most likely candidate. tosodouliko.onnx is the int8
# model with the adapter as part of its single input: the
# first CAPACITY floats are rank-16 A and B for all 12 slots (the answer, zero-padded), the rest
# are rows of T token ids then K scored positions.
#
# Points: 100 * x**2, x = (accuracy - released) / (top - released) clamped to [0, 1]. 0 is the model as
# released (no adapter): it is already above chance (1/8) from word frequency alone, so anchoring
# at chance would give points for doing nothing. 100 is the committee's solution (kataskevi/07_solution.py);
# Chasandras's (synthetic questions from the grammar's templates) scores higher but is not a realistic target, so it
# only clips at 100. In the final grading top is max(this, the best submission's accuracy). With the square the best
# adapter trained without invented words (rank 8 everywhere, UniMorph only, 85.4% on krifes) gets about 87.
# Correct answers out of the level's items, as this grader counts them (Pyodide, int8 graph), 3 Nov 2026 (v4: the levels from one generator, the declensions as often as in the language).
ANCHORS = {  # level: (released, top)
    "lexeis": (95 / 300, 266 / 300),
    "fantastikes": (0 / 10, 6 / 10),
    "krifes": (275 / 1000, 896 / 1000),
}
# lexeis are real UniMorph lemmas, which anyone may train on; fantastikes and krifes are invented
# lemmas («wug» words) built from regular paradigms, which exist nowhere, so only an adapter that
# learnt the rule can inflect them. krifes (private/krifes.json) is graded after the contest.

MODEL = "tosodouliko.onnx"
N_LAYER, N_EMBD, R_MAX = 6, 320, 16
SLOTS = {"attn": (N_EMBD, 3 * N_EMBD), "proj": (N_EMBD, N_EMBD)}
MODULES = [f"{i}.{s}" for i in range(N_LAYER) for s in SLOTS]
CAPACITY = sum(R_MAX * (i + o) for i, o in SLOTS.values()) * N_LAYER
BUDGET = 100_000
T, K = 40, 10
CHUNK = 128  # rows per model call

with open("items.json", encoding="utf-8") as f:
    LEVELS = json.load(f)
if os.path.exists("krifes.json"):
    with open("krifes.json", encoding="utf-8") as f:
        LEVELS["krifes"] = json.load(f)


def decode(answer):
    """The adapter as one flat vector of CAPACITY floats, or an error message."""
    if isinstance(answer, str):
        try:
            answer = json.loads(answer)
        except ValueError:
            return None, "the answer is not JSON"
    if not isinstance(answer, dict):
        return None, "the answer must be an object {\\"<block>.<slot>\\": {\\"A\\": ..., \\"B\\": ...}}"
    slots, total = {}, 0
    for name, ab in answer.items():
        if name not in MODULES:
            return None, f"unknown slot {name!r} (expected one of {', '.join(MODULES)})"
        if not isinstance(ab, dict) or not isinstance(ab.get("A"), str) or not isinstance(ab.get("B"), str):
            return None, f"{name}: expected {{\\"A\\": base64, \\"B\\": base64}}"
        try:
            A = np.frombuffer(base64.b64decode(ab["A"], validate=True), dtype="<f2").astype(np.float32)
            B = np.frombuffer(base64.b64decode(ab["B"], validate=True), dtype="<f2").astype(np.float32)
        except ValueError:
            return None, f"{name}: A and B must be base64 of float16 arrays"
        n_in, n_out = SLOTS[name.split(".")[1]]
        r = A.size // n_in
        if A.size != r * n_in or not 1 <= r <= R_MAX or B.size != r * n_out:
            return None, f"{name}: A must be [{n_in}, r] and B [r, {n_out}] with 1 <= r <= {R_MAX}"
        if not (np.isfinite(A).all() and np.isfinite(B).all()):
            return None, f"{name}: weights must be finite"
        slots[name] = (A.reshape(n_in, r), B.reshape(r, n_out))
        total += A.size + B.size
    if total > BUDGET:
        return None, f"{total:,} floats, over the budget of {BUDGET:,}"
    parts = []
    for name in MODULES:
        n_in, n_out = SLOTS[name.split(".")[1]]
        A = np.zeros((n_in, R_MAX), np.float32)
        B = np.zeros((R_MAX, n_out), np.float32)
        if name in slots:
            a, b = slots[name]
            A[:, :a.shape[1]] = a
            B[:b.shape[0]] = b
        parts += [A.ravel(), B.ravel()]
    print(f"Adapter: {len(slots)} slots, {total:,} / {BUDGET:,} floats")
    return np.concatenate(parts), None


def accuracy(flat, items):
    rows = np.array([r for it in items for r in it["rows"]], dtype=np.float32)
    scores = []
    progress = globals().get("report_progress")  # the site's progress bar; absent elsewhere
    for i in range(0, len(rows), CHUNK):
        x = np.concatenate([flat, rows[i:i + CHUNK].ravel()])
        scores += list(run_onnx_inference(x.tolist(), MODEL))
        if progress:
            progress(min(i + CHUNK, len(rows)) // len(items[0]["rows"]), len(items))
    scores = np.array(scores).reshape(len(items), -1)
    return float(np.mean(scores.argmax(1) == np.array([it["answer"] for it in items])))


def evaluate(level_id, answer):
    if level_id not in ANCHORS:
        print(f"Unknown level {level_id}")
        return 0
    flat, problem = decode(answer)
    if problem:
        print(f"[!] Invalid adapter: {problem}")
        return 0 if level_id in LEVELS else -1
    if level_id not in LEVELS:
        print(f"{level_id}: valid adapter. This level is graded after the contest.")
        return -1
    acc = accuracy(flat, LEVELS[level_id])
    lo, hi = ANCHORS[level_id]
    points = round(100 * float(np.clip((acc - lo) / (hi - lo), 0, 1)) ** 2, 2)
    print(f"{level_id}: accuracy {acc:.3f} (released model {lo:.3f}, reference {hi:.3f}) -> {points} points")
    return points
`;export{e as default};
