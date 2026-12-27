"""Sincroniza a lista de hashes CSS depois de gerar o blog."""
import base64
import hashlib
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
home = root / "index.html"
blog = root / "blog"
pages = [home, blog / "index.html", *blog.glob("*/index.html")]

def css_hash(path):
    text = path.read_text(encoding="utf-8")
    css, = re.findall(r"<style>(.*?)</style>", text, re.S)
    digest = hashlib.sha256(css.encode()).digest()
    return "'sha256-" + base64.b64encode(digest).decode() + "'"

hashes = list(dict.fromkeys(map(css_hash, pages)))
if len(hashes) != 2:
    raise ValueError("Confira o CSS da página inicial e a uniformidade do blog.")
policy = "style-src " + " ".join(hashes) + ";"
for file in [*pages, root / ".htaccess", root / "vercel.json", root / "tools/gerar_blog.py"]:
    text = file.read_text(encoding="utf-8")
    new, count = re.subn(r"style-src [^;]+;", policy, text)
    if count != 1:
        raise ValueError(file)
    if text != new:
        file.write_text(new, encoding="utf-8", newline="\n")
