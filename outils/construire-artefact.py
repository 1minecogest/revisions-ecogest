# Assemble index.html + CSS + JS en un seul fichier pour l'artefact Claude.
# Usage : python3 outils/construire-artefact.py . artefact.html
import re, sys
src, out = sys.argv[1], sys.argv[2]
html = open(f'{src}/index.html', encoding='utf8').read()
html = html.replace('<link rel="stylesheet" href="css/style.css">', '<style>\n' + open(f'{src}/css/style.css', encoding='utf8').read() + '</style>')
def inline(m):
    return '<script>\n' + open(f'{src}/{m.group(1)}', encoding='utf8').read() + '</script>'
html = re.sub(r'\n<link [^>]*data-pwa>', '', html)
html = re.sub(r'<script src="([^"]+)"></script>', inline, html)
html = html.replace('<script>\n/* Chapitres visibles', '<script>window.APERCU = true; // aperçu privé : tous les chapitres</script>\n<script>\n/* Chapitres visibles', 1)
assert not re.search(r'<script src="js/[^"]+"></script>', html) and 'href="css/' not in html
open(out, 'w', encoding='utf8').write(html)
print(len(html), 'octets')
