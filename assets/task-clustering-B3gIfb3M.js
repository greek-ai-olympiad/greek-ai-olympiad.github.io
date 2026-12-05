const n=`import json
import math
import os

# Grade: for each task, the adjusted mutual information (AMI, as scikit-learn's adjusted_mutual_info_score,
# arithmetic normalisation) between the submitted clusters and the true ones; negative AMI is 0, and task 4
# counts min(1.05 * AMI, 1). Level score = 100 * that, and the site's weighted mean over the four levels
# (weights 15/25/25/35 in config.yaml) is the statement's
#   Score = 100 * (0.15 S1 + 0.25 S2 + 0.25 S3 + 0.35 min(1.05 S4, 1)).
# The same rules as the contest's score.py: every id of the task exactly once, names free (numbers or strings).
# The true clusters are private (private/answers.json, {"task1": {"id": [...], "cluster": [...]}, ...});
# without them a valid answer is checked and graded after the contest (-1).
TASKS = ("task1", "task2", "task3", "task4")
ANSWERS = "answers.json"
IDS = "ids.json"   # requiredFiles: the ids of every task, to check an answer without the private data


def _entropy(counts, n):
    return -sum(v / n * math.log(v / n) for v in counts.values())


def ami(a, b):
    """Adjusted mutual information with arithmetic normalisation, as in scikit-learn:
    (MI - E[MI]) / (mean(H(a), H(b)) - E[MI]), with E[MI] under random labelings of the same
    cluster sizes. Plain Python: the evaluation set is small, and this keeps the grader
    dependency-free."""
    n = len(a)
    ca, cb, counts = {}, {}, {}
    for x, y in zip(a, b):
        counts[(x, y)] = counts.get((x, y), 0) + 1
        ca[x] = ca.get(x, 0) + 1
        cb[y] = cb.get(y, 0) + 1
    if len(ca) == len(cb) == 1 or n == 0:
        return 1.0
    mi = sum(nij / n * math.log(nij * n / (ca[x] * cb[y])) for (x, y), nij in counts.items())
    lg = math.lgamma
    emi = 0.0
    for ai in ca.values():
        for bj in cb.values():
            for nij in range(max(1, ai + bj - n), min(ai, bj) + 1):
                log_p = (lg(ai + 1) + lg(bj + 1) + lg(n - ai + 1) + lg(n - bj + 1)
                         - lg(n + 1) - lg(nij + 1) - lg(ai - nij + 1) - lg(bj - nij + 1)
                         - lg(n - ai - bj + nij + 1))
                emi += nij / n * math.log(n * nij / (ai * bj)) * math.exp(log_p)
    denominator = (_entropy(ca, n) + _entropy(cb, n)) / 2 - emi
    denominator = min(denominator, -1e-12) if denominator < 0 else max(denominator, 1e-12)
    return (mi - emi) / denominator


def parse_answer(level_id, answer, ids):
    """The answer is {"id": [...], "cluster": [...]} (or a list of {"id", "cluster"} rows): every id once."""
    if isinstance(answer, str):
        answer = json.loads(answer)
    if isinstance(answer, list):
        answer = {"id": [r.get("id") for r in answer], "cluster": [r.get("cluster") for r in answer]}
    if not isinstance(answer, dict) or "id" not in answer or "cluster" not in answer:
        raise ValueError('the answer must be {"id": [...], "cluster": [...]}')
    sub_ids, clusters = answer["id"], answer["cluster"]
    if len(sub_ids) != len(clusters):
        raise ValueError("id and cluster have different lengths")
    try:
        sub_ids = [int(i) for i in sub_ids]
    except (TypeError, ValueError):
        raise ValueError("every id must be an integer")
    if len(set(sub_ids)) != len(sub_ids) or set(sub_ids) != set(ids):
        raise ValueError(f"every id of {level_id} must appear exactly once ({len(ids)} ids)")
    if any(c is None or c == "" for c in clusters):
        raise ValueError("every row needs a cluster")
    return dict(zip(sub_ids, (str(c) for c in clusters)))


def evaluate(level_id, answer):
    if level_id not in TASKS:
        print(f"Unknown level {level_id}")
        return 0
    if answer is None:
        print(f"{level_id}: no answer -> 0")
        return 0
    with open(IDS, encoding="utf-8") as f:
        ids = json.load(f)[level_id]
    try:
        pred = parse_answer(level_id, answer, ids)
    except (ValueError, json.JSONDecodeError) as e:
        print(f"Invalid answer: {e}")
        return 0
    k = len(set(pred.values()))
    print(f"{level_id}: {len(pred)} rows, {k} clusters")
    if not os.path.exists(ANSWERS):
        print("Valid answer. This task is graded after the contest.")
        return -1
    with open(ANSWERS, encoding="utf-8") as f:
        truth = json.load(f)[level_id]
    true = dict(zip((int(i) for i in truth["id"]), (str(c) for c in truth["cluster"])))
    order = sorted(true)
    s = max(0.0, ami([true[i] for i in order], [pred[i] for i in order]))
    print(f"AMI = {s:.4f}")
    if level_id == "task4":
        s = min(1.05 * s, 1.0)
        print(f"Task 4 counts min(1.05 * AMI, 1) = {s:.4f}")
    grade = round(100 * s, 2)
    print(f"Grade: {grade}")
    return grade
`;export{n as default};
