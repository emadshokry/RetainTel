"""Run with python app/test_api.py after training."""
import json
import unittest
from server import app, HERE, FIELDS


class TestAPI(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()
        self.rows = json.loads((HERE / "static/demo.json").read_text(encoding="utf-8-sig"))

    def test_demo(self):
        self.assertEqual(list(self.client.get("/api/fields").json["fields"]), list(FIELDS))
        batch = self.client.post("/api/score-list", json=self.rows).json
        self.assertEqual(len(batch), 636)
        self.assertEqual(sum(r["flagged"] for r in batch), 123)
        single = self.client.post("/api/predict", json=self.rows[0]).json
        self.assertEqual(single["score"], batch[0]["score"])
        self.assertEqual(set(single["effects"]), set(FIELDS))

    def test_invalid(self):
        for bad in [{}, dict(self.rows[0], status=3), dict(self.rows[0], seconds_of_use=0)]:
            self.assertEqual(self.client.post("/api/predict", json=bad).status_code, 400)
        for bad in [[], [self.rows[0]] * 1001]:
            self.assertEqual(self.client.post("/api/score-list", json=bad).status_code, 400)


if __name__ == "__main__":
    unittest.main()
