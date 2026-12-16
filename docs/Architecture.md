# RetainTel architecture and release checks

## Training and serving

```mermaid
flowchart TD
 A[UCI CSV and fixed group split] --> B[Notebook training and validation]
 B --> C[Saved scikit-learn forest]
 C --> D[Local Flask API]
 C --> E[Export tree nodes and thresholds]
 E --> F[Hosted Worker API]
 E --> G[Offline HTML with local inference]
 D --> H[Browser dashboard]
 F --> H
```

The notebook selects a model on validation data. Its joblib bundle carries the fitted forest, ordered feature names and cutoff. The exporter copies each split, child index and positive leaf estimate into a portable file. The web app uses the same 11 input fields across runtimes. The training target stays out of the demo records.

The hosted Worker serves the UI and accepts JSON on the same origin. Flask is the local Python implementation. The standalone HTML embeds the forest and evaluates it in the browser. The demo uses fictional identities. The app has no persistent customer database. CSV export includes IDs and risk estimates, so keep exported files private. Use anonymized samples only. The public endpoint has no account-level authorization.

## Reproduce a release

1. Follow [setup and API examples](../app/README.md). Run the notebook through Step 19 for a clean Git clone. The local delivery bundle also includes a prebuilt model.
2. Run `python models/verify_model.py` and `python app/test_api.py`. Expected confusion counts are 506 true negatives, 28 false positives, 7 false negatives and 95 true positives.
3. Run `python app/export.py`, then `node app/verify.mjs`. Check the 636 score comparisons before building either JavaScript target.
4. Run `node app/build.mjs` for a Worker ES module or `node app/offline.mjs` for the self-contained demo. Deploy the generated Worker as a module exposing default.fetch. Use the application root as its base URL. No API keys or database are required.
5. Open [health](https://retaintel.appreciativeperiwinkle256.chatgpt.site/api/health) and confirm 100 trees and threshold 0.30. Import the sample file and check for 24 rows, 4 flagged and 1 high risk. Confirm that a missing required field fails and that refresh restores the demo.

If training changes, regenerate the demo, update the evaluation figures and retest the export before release. Keep the last validated bundle for rollback. The current tests assert the original row counts and flags.

## Release evidence

The public batch endpoint returned the same scores and review decisions as Python on the 636 test inputs. The single-record endpoint returned all 11 contributions. Offline and API tests cover invalid inputs and the sample upload. The [screen captures](screens/) show the public demo. See [market limitations](RetainTel-Market.pdf) for conditions before a real pilot.
