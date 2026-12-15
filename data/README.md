# Iranian Churn

Iranian Churn [Dataset]. (2020). UCI Machine Learning Repository. [DOI 10.24432/C5JW3Z](https://doi.org/10.24432/C5JW3Z) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[Dataset description](https://archive.ics.uci.edu/dataset/563/iranian+churn+dataset) · [Download the source ZIP](https://archive.ics.uci.edu/static/public/563/iranian+churn+dataset.zip)

The file **Customer Churn.csv** is copied unchanged from the archive. Its SHA-256 checksum is
`90d5fb6bd1630cd4de4b4d28fcf8b4cb92a8f6ab7484605b0799d47386f7dbe1`.

## Why use these records?

The 3,150 customer records include call activity, failed calls, SMS frequency and complaints. The first nine months of observations precede the month-12 churn label by three months. A retention team could use this interval to prioritize calls. The records come from one Iranian telecom provider, so performance on other providers remains unknown.

## Reproduce the preview

Run [RetainTel.ipynb](../notebooks/RetainTel.ipynb) from the notebooks folder. It uses the local CSV when available and can read the UCI archive in a fresh Colab runtime. The notebook includes the field definitions.

Three headers contain double spaces. Preserve the original file. Check the timing of Status and Customer Value and inspect repeated records before modeling.
