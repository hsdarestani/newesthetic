from pathlib import Path
import re, urllib.request, tinycss2, zipfile

src='https://a-esthetic-natural-elegance.hsdf7rb.workers.dev/'
def fetch(url):
    return urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read().decode('utf-8')
html=fetch(src)
css=re.search(r'<style>(.*?)</style>',html,re.S).group(1)
hero=re.search(r'<main class="hero">(.*?)</main>',html,re.S).group(1)
js=re.search(r'</main><script>(.*?)</script>',html,re.S).group(1)
root='#ae-natural-elegance'
assert hero.count('data:image/webp;base64,')==2
assert hero.count('class="slide"')==4
hero=hero.replace('https://aesthetic-finder-preview.hsdarestani.chatgpt.site/','https://a-esthetic.de/behandlungsfinder/')
for name in ['s','g','edge']:
    hero=hero.replace('id="'+name+'"','id="ae-ne-'+name+'"').replace('url(#'+name+')','url(#ae-ne-'+name+')')
# Scope all approved preview rules. The production header stays independent.
def scope_selector(s):
    s=s.strip()
    if not s: return None
    if re.match(r'^(header\b|\.brand\b|\.nav\b|\.book\b|\.mobilemenu\b)',s): return None
    if s in (':root','html','body'): return root
    if s=='*': return root+', '+root+' *'
    s=re.sub(r'(?<![\w-])\.hero(?![\w-])',root,s)
    if s.startswith('.paused'): return root+s
    if s.startswith(root): return s
    return root+' '+s
def scoped(rules):
    out=[]
    for rule in rules:
        if rule.type=='qualified-rule':
            selectors=[scope_selector(x) for x in tinycss2.serialize(rule.prelude).split(',')]
            selectors=[x for x in selectors if x]
            if selectors:
                out.append(','.join(selectors)+'{'+tinycss2.serialize(rule.content)+'}')
        elif rule.type=='at-rule' and rule.content is not None:
            prefix='@'+rule.at_keyword+tinycss2.serialize(rule.prelude)
            if rule.lower_at_keyword in ('media','supports'):
                out.append(prefix+'{'+scoped(tinycss2.parse_rule_list(rule.content,skip_comments=True,skip_whitespace=True))+'}')
            elif rule.lower_at_keyword in ('keyframes','-webkit-keyframes'):
                out.append(prefix+'{'+tinycss2.serialize(rule.content)+'}')
    return '\n'.join(out)
css=scoped(tinycss2.parse_stylesheet(css,skip_comments=True,skip_whitespace=True))
# Namespace animation names to avoid collisions with the existing site.
keys=re.findall(r'@(?:-webkit-)?keyframes\s+([\w-]+)',css)
for name in set(keys):
    css=re.sub(r'(@(?:-webkit-)?keyframes\s+)'+re.escape(name)+r'(?=\s*\{)',lambda m:m.group(1)+'aeNe_'+name,css)
    css=re.sub(r'(animation(?:-name)?\s*:[^;{}]*)(?<![\w-])'+re.escape(name)+r'(?![\w-])',lambda m:m.group(1)+'aeNe_'+name,css)
css+='''
.aesthetic-snapshot-root > header.header{position:relative!important;background:#17120e!important}
#ae-natural-elegance{width:100%;margin:0;padding:0;min-height:calc(100svh - 92px);color:var(--ink);font:15px Arial,Helvetica,sans-serif}
#ae-natural-elegance a{color:inherit;text-decoration:none}
#ae-natural-elegance a.primary{color:#fff}
#ae-natural-elegance a.secondary{color:#75582e}
#ae-natural-elegance .eyebrow{font-weight:500;line-height:1.5}
#ae-natural-elegance .headline{color:var(--ink)}
#ae-natural-elegance .portrait img{max-width:none}
@media(max-width:700px){#ae-natural-elegance{min-height:calc(100svh - 72px)}}
'''
js=js.replace("document.querySelector('.hero')","document.getElementById('ae-natural-elegance')").replace("document.querySelector('.motion')","hero.querySelector('.motion')").replace("document.querySelector('.cursorlight')","hero.querySelector('.cursorlight')").replace('document.documentElement','hero').replace('document.body.classList.toggle','hero.classList.toggle')
assert "document.body.classList.toggle" not in js and 'document.documentElement' not in js
fragment='<style id="ae-natural-elegance-css">'+css+'</style><section id="ae-natural-elegance" aria-label="Natural Elegance">'+hero+'</section><script>(function(){'+js+'})();</script>'
folder=Path('wordpress-package/aesthetic-natural-elegance')
(folder/'hero.html').write_text(fragment,encoding='utf-8')
# Validate exact substitution against currently served HTML without modifying it.
original=fetch('https://a-esthetic.de/')
pattern=r'<section\b[^>]*\bclass=["\'][^"\']*(?<![\w-])hero(?![\w-])[^"\']*["\'][^>]*>.*?</section>'
matches=list(re.finditer(pattern,original,re.I|re.S))
assert len(matches)==1, f'Homepage hero match count: {len(matches)}'
assert 'aesthetic-snapshot-root' in original
preview=original[:matches[0].start()]+fragment+original[matches[0].end():]
Path('/tmp/ae-home-preview.html').write_text(preview,encoding='utf-8')
assert preview.count('id="ae-natural-elegance"')==1
assert '<footer' in preview and '<header' in preview
dest=Path('wordpress-package/releases/aesthetic-natural-elegance-1.0.0.zip')
dest.parent.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED) as z:
    for name in ['aesthetic-natural-elegance.php','hero.html']:
        z.write(folder/name,'aesthetic-natural-elegance/'+name)
print('Packaged approved two portraits, four rotating phrases and exact homepage-only guard')
