# RetainTel

**Predict churn. Retain customers.**

A telecom retention team can call only a limited number of customers each day. RetainTel aims to help that team decide whom to contact first using customer activity recorded before the decision.

[Read the proposal (PDF)](docs/RetainTel-Proposal.pdf) or [download the editable version (Word)](docs/RetainTel-Proposal.docx).

## Project status

[Open the executed notebook](notebooks/RetainTel.ipynb) for Steps 3–10. The [UCI Iranian Churn dataset](data/README.md) has 3,150 rows, 13 candidate inputs and one target. Training and deployment have not started.

Of 3,150 records, 495 show churn (15.71%). Predicting that everyone stays would miss all 495 while scoring 84.29% on the full file. These percentages describe the dataset, not a model evaluation.

The notebook flags 300 extra copies of complete rows, a one-to-one mapping between Age and Age Group, and seven charge levels above the documented range. No rows have been removed.

## Phase 2 outputs

The [input guide](docs/preparation.md) explains the 11 source fields, average seconds per call and category codes. Every row remains assigned to its original set. The notebook produces 12 numeric model inputs in both original units and standardized form. Only the training set supplies the scaling statistics.

[Training charts](docs/training-churn.png) show observed departure rates by complaint, account status, tariff plan and call count. Of 134 training records with a complaint, 112 ended in churn. Another 186 departures had no complaint. These training-only counts differ from the full-file proposal statistics.

## Fixed data split

[Split assignments](data/split_indices.csv) use zero-based row numbers in the original CSV. Step 6 keeps each of the 2,836 distinct input profiles in one set, including the 14 profiles with both outcomes. It samples within each outcome group using seed 42. The percentages below measure churn in each set.

| Set | Records | Profiles | Departures | Churn rate |
| --- | ---: | ---: | ---: | ---: |
| Training | 1,901 | 1,702 | 298 | 15.68% |
| Validation | 613 | 567 | 95 | 15.50% |
| Test | 636 | 567 | 102 | 16.04% |

Use training data to fit transformations and validation data to choose settings. Reserve test data for final evaluation. Exact input matching cannot establish identity without a customer ID.

## Run the notebook

In Google Colab, upload the notebook and choose **Runtime → Run all**. It can load the public ZIP from UCI without GitHub authentication.

For local use, run these commands from the repository root with Python 3.11 in an activated virtual environment.

~~~bash
python -m pip install -r requirements.txt jupyterlab
python -m jupyter lab notebooks/RetainTel.ipynb
~~~

Select the Python kernel and run all cells. The local CSV allows offline use once dependencies are installed.

## How we will measure success

A simple baseline predicts the most frequent class in the training data. We will compare it with logistic regression, KNN, a decision tree, a random forest and Naive Bayes.

We will use validation accuracy to compare settings and track recall, precision and F1 for customers who leave. The final confusion matrix will show how many at-risk customers we missed and how many unnecessary calls we might make. The test set stays separate until the choices are fixed.

## Project map

| Folder | Purpose |
| --- | --- |
| [data](data/) | Dataset source, selection rationale and loading instructions |
| [notebooks](notebooks/) | Data exploration, preparation, training and evaluation |
| [models](models/) | Local trained model and preprocessing files |
| [app](app/) | Web interface and prediction API |
| [docs](docs/) | [Team workflow](docs/workflow.md), proposal, evaluation and demo materials |

## Team

[Emad Shokry](https://www.linkedin.com/in/emad-shokry/) · [Nour Elbedwehy](https://www.linkedin.com/in/nour-elbedwehy/) · [Hossam Elshafei](https://www.linkedin.com/in/hossam-elshafeii/)
