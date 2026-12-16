# Phase 2 input guide

The [executed notebook](../notebooks/RetainTel.ipynb) is the reference implementation. Run Steps 3–10 in order. The original CSV and Step 6 split stay fixed.

## What an agent needs to supply

Use values known at the end of month nine. Churn is the month-12 label and never enters the form. Each row below describes one of the eleven inputs.

| Field after header cleanup | Unit or allowed values | Model field |
| --- | --- | --- |
| call_failure | Number of failed calls | call_failure |
| complains | 0 for no complaint, 1 for a complaint | complains |
| subscription_length | Months subscribed | subscription_length |
| charge_amount | Ordered level, normally 0–9. Flag 10 for review. | charge_amount |
| seconds_of_use | Total call time in seconds | seconds_of_use |
| frequency_of_use | Number of calls | frequency_of_use |
| frequency_of_sms | Number of messages | frequency_of_sms |
| distinct_called_numbers | Number of different numbers called | distinct_called_numbers |
| age_group | Recorded group from 1 to 5 | age_group |
| tariff_plan | 1 for pay as you go, 2 for a contract | is_contract, 0 or 1 |
| status | 1 for active, 2 for inactive at observation time | is_inactive, 0 or 1 |

For the optional experiment, calculate the twelfth input, seconds_per_call, from total seconds divided by calls. Use 0 for a record with zero calls and zero seconds. Reject inconsistent call and time totals. Do not use a current account status collected after the prediction date.

Age repeats the group information. Customer Value has no reproducible formula in the source description. Neither field is required for prediction. Retaining Age Group helps reproduce the original categories, but age-related performance differences should be reviewed before real use.

## Training checks

- Three training records have charge level 10. The source describes levels 0–9. Keep the value and flag it for review.
- In 83 records, distinct numbers exceed calls. The mismatch remains unexplained. Keep the original measurements pending clarification.
- An IQR check flagged 464 of 1,901 training records across seven measures. No values were clipped or removed. Counts of heavy users can be legitimate.
- All exploratory plots in Step 8 use only training rows. Complaint and activity differences describe associations. They do not establish why anyone left.

## Which representation to use

Use the output of encode(build_features(clean_headers(...))) on the source feature tables, with the exact column order in X_train_ready. The function build_features removes age and customer_value from the original table. The web form already omits both.

Use X_train_ready, X_val_ready and X_test_ready for tree models. For logistic regression and KNN, use the corresponding scaled arrays. Fit the scaler once on training rows only. Step 18 also evaluates models without seconds_per_call. The selected forest uses the eleven original inputs after encoding. It does not require a scaler. See the [model guide](../models/README.md).

The final check in Step 10 verifies index alignment, finite values, standardization and the absence of identical final profiles across splits. The checks cannot detect a customer appearing under different profiles because the file has no customer ID.
