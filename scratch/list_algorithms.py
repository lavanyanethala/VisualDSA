import re

with open(r"D:\Nandini\Work Space\VisualDSA_Immersive\src\data\algorithms.js", "r", encoding="utf-8") as f:
    text = f.read()

# Extract algorithms
matches = re.findall(r"id:\s*'([a-zA-Z0-9_\-]+)',\s*name:\s*'([^']+)'", text)
print(f"Total algorithms found: {len(matches)}")
for algo_id, name in matches:
    print(f"  {algo_id}: {name}")
