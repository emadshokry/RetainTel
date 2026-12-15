"""Verify the local Step 19 export in a new Python process without retraining."""
from pathlib import Path

import joblib
import pandas as pd
import sklearn
from sklearn.metrics import confusion_matrix

root = Path(__file__).resolve().parents[1]
bundle = joblib.load(root / "models" / "retaintel.joblib")
assert bundle["sklearn_version"] == sklearn.__version__
assert bundle["model"].classes_.tolist() == [0, 1]
assert bundle["threshold"] == 0.30
assert len(bundle["columns"]) == 11

df = pd.read_csv(root / "data" / "Customer Churn.csv")
df.columns = df.columns.str.lower().str.split().str.join("_")
split = pd.read_csv(root / "data" / "split_indices.csv", index_col="row_index")
test = df.loc[split["split"] == "Test"].copy()
test["is_contract"] = test["tariff_plan"].map({1: 0, 2: 1})
test["is_inactive"] = test["status"].map({1: 0, 2: 1})
inputs = test[bundle["columns"]]
assert not inputs.isna().any().any()
scores = bundle["model"].predict_proba(inputs)[:, 1]
predictions = (scores >= bundle["threshold"]).astype(int)
matrix = confusion_matrix(test["churn"], predictions, labels=[0, 1])
print(matrix)
assert matrix.tolist() == [[506, 28], [7, 95]]
print("Verified the exported forest on all 636 test records.")
