# Choosing the dataset

**Question** — Can a telecom provider use a customer's past activity to estimate whether they will leave by a later date?

## Recommended candidate

[UCI Iranian Churn](https://archive.ics.uci.edu/dataset/563/iranian+churn+dataset) covers 3,150 customers. UCI describes 13 features aggregated over the first nine months and a churn label recorded at the end of month 12. The gap gives a retention team three months to act.

Call failures, complaints, call activity and SMS frequency describe the customer experience directly. The data comes from one provider in Iran. Performance elsewhere would need separate validation.

Before training, check the meaning and availability of Status and Customer Value, examine repeated rows, and confirm the distribution of Churn. Keep features out if they contain information learned after the prediction date.

## Other options

- The supplied IBM Telco sample has 7,043 customers and useful billing and contract details. Its file lacks call and complaint history.
- The separate churn notebook uses support calls and payment delays. Its saved XGBoost accuracy changed from 50.34% on the supplied split to 93.37% after combining and repartitioning the files. The original CSVs were unavailable for verification. The two scores answer different evaluation questions.

## Data handling

Record the selected source, license, file name and retrieval steps here before training. Keep raw files in this folder locally. Never commit personal customer records.
