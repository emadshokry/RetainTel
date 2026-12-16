"""Generate the demo records and the portable tree data for the hosted API."""
from server import HERE, FIELDS, forest, feature_names, threshold, score
import json, csv
from pathlib import Path
import sys
import pandas as pd

def export(folder):
    folder.mkdir(exist_ok=True,parents=True)
    data_dir = HERE.parent / "data"
    raw = pd.read_csv(data_dir / "Customer Churn.csv")
    raw.columns = raw.columns.str.lower().str.split().str.join("_")
    splits = pd.read_csv(data_dir / "split_indices.csv")
    demo = raw.loc[splits.split.eq("Test"), list(FIELDS)].to_dict("records")
    def save(path, value):
        path.write_text(json.dumps(value, separators=(",",":")), encoding="utf-8")
    save(HERE/"static"/"demo.json", demo)
    with (HERE/"static"/"sample.csv").open("w",newline="",encoding="utf-8") as f:
        out = csv.DictWriter(f,fieldnames=["customer_id", *FIELDS])
        out.writeheader()
        for i,d in enumerate(demo[:24],1):
            out.writerow({"customer_id": f"DEMO-{i:03}",**d})
    trees = []
    for model in forest.estimators_:
        t=model.tree_
        trees.append([[int(t.feature[i]),float(t.threshold[i]),int(t.children_left[i]),
                       int(t.children_right[i]),float(t.value[i,0,1])] for i in range(t.node_count)])
    save(folder/"forest.json",dict(columns=feature_names,threshold=threshold,trees=trees))
    save(folder/"expected.json",score(demo,True))
    print(len(trees),"trees,",len(demo),"demo records. No outcome column exported.")

if __name__=="__main__":
    export(Path(sys.argv[1]) if len(sys.argv)>1 else HERE.parent/"models"/"portable")
