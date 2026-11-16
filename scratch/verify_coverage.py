# -*- coding: utf-8 -*-
"""
Verification of catalog coverage and Python snippet mapping.
"""
import re
import os

BASE_DIR = r"D:\Nandini\Work Space\VisualDSA_Immersive"

with open(os.path.join(BASE_DIR, "src", "data", "algorithms.js"), "r", encoding="utf-8") as f:
    algo_text = f.read()

with open(os.path.join(BASE_DIR, "src", "data", "pythonSnippets.js"), "r", encoding="utf-8") as f:
    snippet_text = f.read()

algo_ids = set(re.findall(r"id:\s*'([a-zA-Z0-9_\-]+)'", algo_text))
snippet_ids = set(re.findall(r"'([a-zA-Z0-9_\-]+)':\s*\{", snippet_text))

print(f"Total algorithms in catalog: {len(algo_ids)}")
print(f"Total snippets in pythonSnippets: {len(snippet_ids)}")

missing = algo_ids - snippet_ids
if missing:
    print(f"WARNING: The following algorithms are missing Python snippets: {missing}")
else:
    print("SUCCESS: 100% of algorithms have a dedicated Python snippet implementation!")
