import re
with open(r"D:\Nandini\Work Space\VisualDSA_Immersive\src\data\algorithms.js", "r", encoding="utf-8") as f:
    text = f.read()

categories_keys = re.findall(r"'([a-zA-Z0-9_\-]+)':\s*\[", text)
print("ALGORITHM_CATALOG keys:", categories_keys)

with open(r"D:\Nandini\Work Space\VisualDSA_Immersive\src\data\categories.js", "r", encoding="utf-8") as f:
    cat_text = f.read()

cat_ids = re.findall(r"id:\s*'([a-zA-Z0-9_\-]+)'", cat_text)
print("DSA_CATEGORIES ids:", cat_ids)
