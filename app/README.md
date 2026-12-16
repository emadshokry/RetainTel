# RetainTel web app

## Step 20 · Start the dashboard

From the repository root, install the dependencies in a clean Python environment. Run the [training notebook](../notebooks/RetainTel.ipynb) through Step 19 to create models/retaintel.joblib. Load only a model you trained yourself.

~~~bash
python -m pip install -r requirements.txt
python app/test_api.py
python app/server.py
~~~

Open http://127.0.0.1:5074/ in a browser. Flask serves the interface and runs scikit-learn locally. The development server is for local use.

## Step 21 · Review a customer

Overview starts with 636 held-out input records from the [UCI dataset](../data/README.md). Names and IDs are fictional. Search Customers or filter by risk. Open an account to review its score and suggested follow-up. Mark it reviewed to track your progress. Model insights shows fixed evaluation metrics, even after importing a new list.

## Step 22 · Score a new account

Choose New prediction. Enter all 11 integer inputs. Calls and duration must both be zero or both positive. The UI warns about unusual values. A score of 30 out of 100 triggers review. The high band starts at 70 for prioritization. The score is an uncalibrated model estimate. Each contribution averages changes in the model's churn estimate along decision paths. It describes the prediction and cannot establish a cause. Suggested actions use simple rules and need human review.

## Step 23 · Work with a list

Import [sample.csv](static/sample.csv) and select Score customers. Expect 24 records and 4 review flags. Use the headers as a template. Supply unique anonymous IDs or omit customer_id for generated IDs. The browser sends only numeric inputs to the scoring API. Export before reloading or replacing a list. Records and review marks live in page memory. Use anonymous demonstration data only.

## Step 24 · API

| Method | Path | Result |
| --- | --- | --- |
| GET | /api/health | Model, number of trees and threshold |
| GET | /api/fields | Field labels, bounds, categories and threshold |
| POST | /api/predict | One JSON object returns score, flagged and effects |
| POST | /api/score-list | Array of 1–1,000 objects returns scores and flags in input order |

Send application/json up to 1,000,000 bytes. Invalid values return HTTP 400, oversized bodies return 413. Example body for a single customer

~~~json
{"subscription_length":38,"tariff_plan":1,"status":1,"charge_amount":0,"age_group":1,"complains":0,"frequency_of_use":66,"seconds_of_use":4198,"call_failure":10,"frequency_of_sms":1,"distinct_called_numbers":35}
~~~

## Step 25 · Reproduce the hosted and offline builds

With the saved model and Node.js 24, run from the repository root

~~~bash
python app/export.py
node app/verify.mjs
node app/build.mjs
node app/offline.mjs
~~~

The exporter writes tree nodes and Python reference predictions into models/portable. Verification checks the decisions, scores and feature contributions for all 636 held-out rows. The optional Worker build is models/portable/index.js, an ES module exposing a fetch handler for a Worker runtime. Deploy that module to a compatible host. Publish models/portable/RetainTel.html as index.html for GitHub Pages. The [current deployment](https://emadshokry.github.io/retaintel-demo/) is public. Use anonymous test data only. For a disconnected demo, open models/portable/RetainTel.html directly. It scores in the browser and embeds the exported model, demo inputs and [Inter font license](static/OFL.txt).
