import json
import tempfile
import unittest
from pathlib import Path

from documents import convert


class Conversion(unittest.TestCase):
    def test_totals(self):
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder) / "out.json"
            totals = convert(Path(__file__).with_name("documents.csv"), output)
            self.assertEqual(totals, {"done": 6, "todo": 1})
            self.assertEqual(json.loads(output.read_text())[0]["pages"], 2)
