# Checking the exported classifier

Run the notebook first. Step 19 creates `models/retaintel.joblib` locally and prints a reload check. The repository keeps the training recipe and results. The generated binary stays local. Only load a joblib file you created or trust.

Run `python models/verify_model.py` from the repository root after installing the dependencies. The script loads the trained forest without fitting anything, prepares the eleven fields from the original records and compares the resulting counts with the published confusion matrix.

## Inference contract

Use the eleven original fields listed in the [input guide](../docs/preparation.md). Map tariff plan and account status from 1/2 to 0/1. Feed the columns in the order stored under `columns`. The winning forest uses unscaled inputs and excludes age, customer value and average call duration. Neither a separate scaler nor the target is required.

The positive class is 1. Use `predict_proba(X)[:, 1]` for ranking. Flag a row if its score is at least the stored threshold (0.30). Calling `predict()` directly would use a different decision rule. Scores are uncalibrated. A score of 0.30 is not a verified 30% chance of departure.

The sample comes from one provider. Monitor performance on new data before relying on the model in another setting. The records have no customer IDs, so identical input grouping cannot rule out the same person appearing with different recorded behavior.
