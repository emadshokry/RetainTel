"""RetainTel: local Flask API using the original scikit-learn model."""
import json

from pathlib import Path
import joblib
import pandas as pd
from flask import Flask, jsonify, request, send_from_directory

HERE = Path(__file__).resolve().parent
FIELDS = json.loads((HERE / "fields.json").read_text(encoding="utf-8-sig"))
bundle = joblib.load(HERE.parent / "models" / "retaintel.joblib")
forest = bundle["model"]
columns = bundle["columns"]
threshold = bundle["threshold"]
feature_names = [{"is_contract":"tariff_plan","is_inactive":"status"}.get(k,k) for k in columns]
app = Flask(__name__, static_url_path="/static")
app.json.sort_keys = False
app.config["MAX_CONTENT_LENGTH"] = 1_000_000

def prepare(row):
    if not isinstance(row, dict):
        raise ValueError("Expected a customer record.")
    for key, (label, low, high, *_) in FIELDS.items():
        v = row.get(key)
        if type(v) not in [int, float] or not low <= v <= high or int(v) != v:
            raise ValueError(f"{label} must be a whole number from {low} to {high}.")
    if (row["frequency_of_use"] == 0) != (row["seconds_of_use"] == 0):
        raise ValueError("Calls and call time must both be zero or both positive.")
    return [row[key] - int(key in ("tariff_plan","status")) for key in feature_names]

def explain(x):
    # Attribute score changes along each visited path, averaged over trees.
    effect = dict.fromkeys(feature_names, 0.0)
    for estimator in forest.estimators_:
        tree = estimator.tree_
        node = 0
        while tree.children_left[node] != -1:
            col = tree.feature[node]
            child = tree.children_left[node] if x[col] <= tree.threshold[node] else tree.children_right[node]
            delta = tree.value[child,0,1] - tree.value[node,0,1]
            effect[feature_names[col]] += float(delta) / len(forest.estimators_)
            node = child
    return effect

def score(rows, details=False):
    if not isinstance(rows, list) or not 1 <= len(rows) <= 1000:
        raise ValueError("Submit between 1 and 1,000 customers.")
    data = []
    for i, row in enumerate(rows, 1):
        try:
            data.append(prepare(row))
        except ValueError as err:
            raise ValueError(f"Record {i}: {err}") from err
    scores = forest.predict_proba(pd.DataFrame(data, columns=columns))[:,1]
    results = []
    for row, value in zip(data, scores):
        result = {"score":float(value), "flagged":bool(value >= threshold)}
        if details:
            result["effects"] = explain(row)
        results.append(result)
    return results

@app.get("/")
def home():
    return send_from_directory(HERE / "static", "index.html")

@app.get("/api/fields")
def schema():
    return jsonify(fields=FIELDS, threshold=threshold)

@app.get("/api/health")
def health():
    return jsonify(model="Random Forest", trees=len(forest.estimators_), threshold=threshold)

@app.post("/api/predict")
@app.post("/api/score-list")
def predict():
    single = request.path.endswith("predict")
    body = request.get_json(silent=True)
    try:
        results = score([body] if single else body, single)
        return jsonify(results[0] if single else results)
    except ValueError as err:
        return jsonify(error=str(err)), 400

@app.errorhandler(413)
def large(_):
    return jsonify(error="Request exceeds 1 MB."), 413

@app.after_request
def no_store(res):
    if request.path.startswith("/api/"):
        res.headers["Cache-Control"] = "no-store"
    res.headers["X-Content-Type-Options"] = "nosniff"
    return res

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5074, debug=False)
