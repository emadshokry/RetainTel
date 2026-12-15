# Team workflow

Each contributor uses their own GitHub account. Once invited, clone the repository once.

~~~bash
git clone https://github.com/emadshokry/RetainTel.git
cd RetainTel
~~~

## One change at a time

1. Update main and start a branch for one task.
2. Edit the files and check the result. For notebooks, restart the runtime and run all cells in order.
3. Review the changes, stage the intended files and commit them with a short description.
4. Push the branch and open a pull request. State what changed and how you checked it. Ask a teammate to review it.

For example, after agreeing on a dataset, the contributor documenting the source can use the following commands.

~~~bash
git switch main
git pull --ff-only
git switch -c codex/dataset-source
# Edit data/README.md before continuing.
git diff
git add data/README.md
git diff --cached
git commit -m "Document the selected churn dataset and its license"
git push -u origin codex/dataset-source
~~~

Keep the reported metrics consistent across the notebook, app, README, presentation and demo. Record the dataset version, split and model settings alongside each reported result.
