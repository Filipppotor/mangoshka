"""Собирает src/ в один файл docs/index.html (шрифты и иконки внутри)."""
import base64, json, pathlib, re, sys
root = pathlib.Path(__file__).parent; nm = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'node_modules')
def face(fam, f, w, rng): return f"@font-face{{font-family:'{fam}';font-weight:{w};font-display:swap;unicode-range:{rng};src:url(data:font/woff2;base64,{base64.b64encode((nm/f).read_bytes()).decode()}) format('woff2')}}"
LAT='U+0000-00FF,U+2000-206F,U+20AC,U+2122,U+2212'; EXT='U+0100-02BA,U+02BD-02C5,U+1E00-1E9F'; CYR='U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116'
css=''
for fam,p,w in (('Dela Gothic One','@fontsource/dela-gothic-one/files/dela-gothic-one-%s-400-normal.woff2','400'),('Golos Text Variable','@fontsource-variable/golos-text/files/golos-text-%s-wght-normal.woff2','400 900'),('Balsamiq Sans','@fontsource/balsamiq-sans/files/balsamiq-sans-%s-700-normal.woff2','700')):
    for s,r in (('latin',LAT),('latin-ext',EXT),('cyrillic',CYR)): css+=face(fam,p%s,w,r)
css+=(root/'src/app.css').read_text()
js=''.join((root/f'src/{n}.js').read_text()+'\n' for n in ('art','data','app'))
names=sorted(set(re.findall(r"ic\('([\w-]+)'\)",js))|{'house','search','library','user','play','pause'})
icons={n:re.sub(r'\s+',' ',re.search(r'<svg[^>]*>(.*)</svg>',(nm/f'lucide-static/icons/{n}.svg').read_text(),re.S)[1]).strip() for n in names}
cfg=json.loads((root/'config.json').read_text())
js=f'const CONFIG={json.dumps(cfg)},ICONS={json.dumps(icons)};\n'+js
html=(root/'src/index.html').read_text().replace('/*CSS*/',css).replace('/*JS*/',js.replace('</script','<\\/script'))
(root/'docs').mkdir(exist_ok=True); (root/'docs/index.html').write_text(html); (root/'docs/.nojekyll').touch()
lib=root/'docs/library.json'
if not lib.exists(): lib.write_text('[]\n')
print('docs/index.html', len(html)//1024, 'KB')
