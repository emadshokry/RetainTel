# RetainTel

**Predict churn. Retain customers.**

A telecom retention team can call only a limited number of customers each day. RetainTel aims to help that team decide whom to contact first using customer activity recorded before the decision.

[Read the proposal (PDF)](docs/RetainTel-Proposal.pdf) or [download the editable version (Word)](docs/RetainTel-Proposal.docx).

## Demo and submission

[Open RetainTel](https://retaintel.appreciativeperiwinkle256.chatgpt.site/) with anonymous examples only. Choose New prediction, select High risk example and press Predict risk. For batch scoring, import [the sample CSV](app/static/sample.csv). Expect 24 records and 4 review flags.

![RetainTel overview](docs/screens/view1.jpg)

[Ranked queue](docs/screens/view2.jpg) · [Customer review](docs/screens/view3.jpg) · [Model insights](docs/screens/view4.jpg)

| Topic | Files |
| --- | --- |
| Walkthrough | [Video, 4 min 2 sec](docs/RetainTel.mp4), [English captions](docs/RetainTel.srt) |
| Presentation | [Slides (PDF)](docs/RetainTel-Slides.pdf) |
| Engineering | [Architecture and checks](docs/Architecture.md), [user guide and API](app/README.md), [model contract](models/README.md) |

The video uses synthetic English narration and real interface screenshots.

## Project status

[Open the executed notebook](notebooks/RetainTel.ipynb) for Steps 3–19. The [UCI Iranian Churn dataset](data/README.md) has 3,150 rows, 13 candidate inputs and one target. The selected forest is trained and tested. The [web app and API](app/README.md) are complete for Steps 20–25. The [hosted demo](https://retaintel.appreciativeperiwinkle256.chatgpt.site) is public. See the app guide to run locally or generate a standalone HTML demo.

Of 3,150 records, 495 show churn (15.71%). Predicting that everyone stays would miss all 495 while scoring 84.29% on the full file. These percentages describe the dataset, not a model evaluation.

The notebook flags 300 extra copies of complete rows, a one-to-one mapping between Age and Age Group, and seven charge levels above the documented range. No rows have been removed.

## Held-out results

**Random Forest** reached 94.50% test accuracy and identified 95 of 102 departures. It made 28 false alerts and missed 7 departures. Step 18 selected it by validation accuracy, then F1 and recall. The selected configuration uses 100 trees, depth 12, seed 42, eleven unscaled inputs and a cutoff of 0.30.

| Model | Validation accuracy | Test accuracy | Test precision | Test recall | Test F1 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Baseline | 84.50% | 83.96% | 0.00% | 0.00% | 0.00% |
| Random Forest | 97.23% | 94.50% | 77.24% | 93.14% | 84.44% |
| Decision Tree | 96.90% | 94.18% | 82.18% | 81.37% | 81.77% |
| KNN | 95.92% | 94.97% | 79.17% | 93.14% | 85.59% |
| Logistic Regression | 91.52% | 89.94% | 85.19% | 45.10% | 58.97% |
| Naive Bayes | 80.75% | 77.67% | 41.15% | 91.18% | 56.71% |

The five classifiers and majority baseline share the same test records. KNN made three more correct decisions than the forest on this sample. The winner was fixed before testing. The validation score reflects selection from 590 comparisons. The test result is an internal estimate for this dataset.

![Test set scores and the confusion matrix](docs/results/comparison.png)

With a budget of 50 calls, ranking by forest score found 49 departures. Starting with the 57 complaints and breaking ties with seed 42 found 39. This does not establish whether contact would prevent churn.

[Starting validation scores](docs/results/starting_validation.csv), [tuning comparisons](docs/results/tuning.csv), [chosen validation scores](docs/results/validation.csv), [test scores](docs/results/test.csv) and [50-call results](docs/results/outreach.csv) are available as CSV files. The metric columns use fractions from 0 to 1.

## Phase 5 · Market readiness

[Read the two-page market brief](docs/RetainTel-Market.pdf) or [download the pilot calculator](docs/RetainTel-Pilot.html) and open it in a browser. Both work offline. The source links in the brief require internet access.

- **Step 26** identifies the buyer, daily call budget and value of a ranked queue. Of the 57 test accounts with complaints, 45 later left. Any 50 of those 57 contain 38 to 45 departures. The model selected 49 departures in 50 slots.
- **Step 27** compares the complaint queue, RetainTel, [Microsoft Dynamics 365 Customer Insights](https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/predictions) and [Pega Customer Decision Hub](https://academy.pega.com/sites/default/files/media/documents/2025-09/MIS26306-9-EN-StudentGuide.pdf#page=18) by workflow. Only the complaint rule and RetainTel were tested on our data.
- **Step 28** proposes a paid pilot and monthly team license. Change costs, contribution margin and incremental retention in the calculator. All financial values are illustrative.
- **Step 29** specifies a randomized trial and rollout safeguards. Measure extra retention against usual service before making claims about savings.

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

Step 19 exports the classifier to models/retaintel.joblib. Follow the [reload instructions](models/README.md) to check the saved model in a separate Python process.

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
