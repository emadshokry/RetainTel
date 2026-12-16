// The hosted API walks the exact trained trees exported by export.py.
export function predict(forest, fields, row, explain = false) {
  if (!row || typeof row !== "object" || Array.isArray(row)) throw Error("Expected a customer record.");
  for (const [key,[label,min,max]] of Object.entries(fields)) {
    const value = row[key];
    if (!Number.isInteger(value) || value < min || value > max)
      throw Error(label+" must be a whole number from "+min+" to "+max+".");
  }
  if ((!row.frequency_of_use) !== (!row.seconds_of_use))
    throw Error("Calls and call time must both be zero or both positive.");
  const x = forest.columns.map(k => Math.fround(row[k] - Number(k==="status" || k==="tariff_plan")));
  const effects = Array(x.length).fill(0);
  let score = 0;
  for (const tree of forest.trees) {
    let node = tree[0];
    while (node[2] !== -1) {
      const i = node[0], child = tree[x[i] <= node[1] ? node[2] : node[3]];
      if (explain) effects[i] += (child[4] - node[4]) / forest.trees.length;
      node = child;
    }
    score += node[4];
  }
  score /= forest.trees.length;
  const result = {score,flagged:score >= forest.threshold};
  if (explain) result.effects=Object.fromEntries(forest.columns.map((k,i)=>[k,effects[i]]));
  return result;
}
