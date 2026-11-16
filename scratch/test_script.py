import re

with open(r"D:\Nandini\Work Space\VisualDSA_Immersive\index.html", "r", encoding="utf-8") as f:
    html = f.read()

m = re.search(r'<script type="text/babel">([\s\S]*?)</script>', html)
if not m:
    print("NO SCRIPT FOUND!")
else:
    code = m.group(1)
    print(f"Babel script length: {len(code)}")
    # Check if AlgorithmCardVisual is inside
    print("Has AlgorithmCardVisual:", "AlgorithmCardVisual" in code)
    print("Has AlgorithmCollection:", "AlgorithmCollection" in code)
    print("Has CategoryShowroom:", "CategoryShowroom" in code)
    print("Has SectionIntro:", "SectionIntro" in code)
