# Gera a versão de arquivo único (para o Artifact) embutindo assets.js, sounds.js e a música
import re,sys,base64
s=open('index.html').read()
for f in ('assets.js','sounds.js','i18n.js'):
    s=re.sub(r'<script src="%s[^"]*"></script>'%re.escape(f),lambda m:'<script>\n'+open(f).read()+'</script>',s)
for var,fn in (('MUSIC_URL','music.mp3'),('MUSIC_MENU_URL','music-menu.mp3')):
    m=re.search(r"%s='([^']+)'"%var,s)
    s=s.replace("'"+m.group(1)+"'","'data:audio/mpeg;base64,"+base64.b64encode(open(fn,'rb').read()).decode()+"'",1)
i=s.index('<title>')
open(sys.argv[1],'w').write(s[i:])
