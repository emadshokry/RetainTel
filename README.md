# RetainTel

**Predict churn. Retain customers.**

A telecom retention team can call only a limited number of customers each day. RetainTel aims to help that team decide whom to contact first using customer activity recorded before the decision.

## Project status

The repository is ready for the first experiment. [Dataset selection](data/README.md) is under review. Training and deployment have not started.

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
