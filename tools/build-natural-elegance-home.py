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
# Isolate every class in the approved hero from WordPress, WPBakery, sliders and chat CSS/JS.
classes=set()
for value in re.findall(r'class="([^"]+)"',hero):
    classes.update(value.split())
classes.update(['paused','pointer-active'])
mapping={name:'ae-ne-'+name for name in classes}
def rename_classes(value):
    return ' '.join(mapping.get(x,x) for x in value.split())
hero=re.sub(r'class="([^"]+)"',lambda m:'class="'+rename_classes(m.group(1))+'"',hero)
for old,new in sorted(mapping.items(),key=lambda x:-len(x[0])):
    # The root and the header selector are not affected.
    css=re.sub(r'\.'+re.escape(old)+r'(?![\w-])','.'+new,css)
    js=js.replace("'.%s'"%old,"'.%s'"%new).replace("'%s'"%old,"'%s'"%new)
# Reserve a single shared grid cell for the four slides. Prevent late CSS from
# altering their widths, normal flow or positions. Keep the two buttons visible.
css+='''
#ae-natural-elegance{display:grid;grid-template-columns:minmax(0,1fr)!important;place-items:center;position:relative;isolation:isolate;overflow:hidden;box-sizing:border-box}
#ae-natural-elegance .ae-ne-copy{box-sizing:border-box;display:block;position:relative;width:min(47vw,700px)!important;max-width:700px;text-align:center;margin:0 auto}
#ae-natural-elegance .ae-ne-headline{display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr)!important;align-items:center!important;justify-items:stretch!important;width:100%!important;min-width:0!important;max-width:none!important;margin:0 auto!important;padding:0!important;justify-self:stretch!important;position:relative!important;overflow:visible!important;text-align:center!important;float:none!important;font:400 16px/1.1 Arial,Helvetica,sans-serif!important}
#ae-natural-elegance .ae-ne-slide{grid-area:1/1!important;position:relative!important;display:grid!important;width:100%!important;min-width:0!important;max-width:none!important;margin:0!important;padding:0!important;float:none!important;align-content:center!important;justify-items:center!important;text-align:center!important;overflow:visible!important;pointer-events:none}
#ae-natural-elegance .ae-ne-slide .ae-ne-kicker,#ae-natural-elegance .ae-ne-slide em{width:100%!important;max-width:none!important;min-width:0;text-align:center;white-space:normal!important}
#ae-natural-elegance .ae-ne-actions{display:flex!important;justify-content:center!important;align-items:center!important;position:relative!important;visibility:visible!important;opacity:1!important;transform:none!important}
#ae-natural-elegance .ae-ne-actions a{display:inline-flex!important;visibility:visible!important;opacity:1!important;position:relative!important;float:none!important}
#ae-natural-elegance .ae-ne-desc{display:block!important;visibility:visible!important;opacity:1;max-width:440px;text-align:center;margin-inline:auto}
@media(max-width:700px){
#ae-natural-elegance{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-end!important;min-height:calc(100svh - 72px);height:auto}
#ae-natural-elegance .ae-ne-copy{width:100%!important;max-width:100%!important;padding:clamp(210px,35svh,310px) 18px 48px!important}
#ae-natural-elegance .ae-ne-portrait{height:clamp(220px,40svh,355px)!important;width:54%!important;top:0!important}
#ae-natural-elegance .ae-ne-headline{min-height:112px!important}
#ae-natural-elegance .ae-ne-slide em{font-size:clamp(35px,10.5vw,63px)!important;line-height:1.04!important}
#ae-natural-elegance .ae-ne-slide:nth-of-type(3) em,#ae-natural-elegance .ae-ne-slide:nth-of-type(4) em{font-size:clamp(32px,8.8vw,52px)!important}
#ae-natural-elegance .ae-ne-actions{gap:8px;flex-wrap:nowrap}
#ae-natural-elegance .ae-ne-actions a{min-width:0;white-space:normal;text-align:center}
}
'''

fragment='<style id="ae-natural-elegance-css">'+css+'</style><section id="ae-natural-elegance" aria-label="Natural Elegance">'+hero+'</section><script>(function(){'+js+'})();</script>'
folder=Path('wordpress-package/aesthetic-natural-elegance')
(folder/'hero.html').write_text(fragment,encoding='utf-8')
# Validate exact substitution against currently served HTML without modifying it.
original=fetch('https://a-esthetic.de/?ae_ne_test=20261207v2')
pattern=r'<section\b[^>]*\bclass=["\'][^"\']*(?<![\w-])hero(?![\w-])[^"\']*["\'][^>]*>.*?</section>'
if 'id="ae-natural-elegance"' in original:
    pattern=r'<style\b[^>]*id=["\']ae-natural-elegance-css["\'][^>]*>.*?</style>\s*<section\b[^>]*id=["\']ae-natural-elegance["\'][^>]*>.*?</section>\s*<script\b[^>]*>.*?</script>'
matches=list(re.finditer(pattern,original,re.I|re.S))
assert len(matches)==1, f'Homepage hero match count: {len(matches)}'
assert 'aesthetic-snapshot-root' in original
preview=original[:matches[0].start()]+fragment+original[matches[0].end():]
Path('/tmp/ae-home-preview.html').write_text(preview,encoding='utf-8')
assert preview.count('id="ae-natural-elegance"')==1
assert '<footer' in preview and '<header' in preview
dest=Path('wordpress-package/releases/aesthetic-natural-elegance-1.0.1.zip')
dest.parent.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED) as z:
    for name in ['aesthetic-natural-elegance.php','hero.html']:
        z.write(folder/name,'aesthetic-natural-elegance/'+name)
print('Packaged approved two portraits, four rotating phrases and exact homepage-only guard')
