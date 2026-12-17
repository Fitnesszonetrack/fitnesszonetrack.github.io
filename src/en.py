import re,json,sys
sys.path.insert(0,'/home/claude')
import ext,lang
T=dict(lang.T);X={'تمارين منزلية':'Home exercises','بلا أدوات':'No equipment','تمارين الدمبل':'Dumbbell exercises','في البيت أو النادي':'At home or the gym','أجهزة النادي':'Gym machines','كل التمارين':'All exercises','أين تتمرن؟':'Where do you train?','تغيير مكان التمرين':'Training place changed','تمارينك الآن منزلية بلا أدوات':'Your workouts are now at home with no equipment','تمارينك الآن في البيت مع دمبل':'Your workouts are now at home with dumbbells','تمارينك الآن في النادي':'Your workouts are now at the gym','اللغة':'Language','العربية':'=','شعار Fitness Zone Track تحيط به أيقونات الغذاء والتمرين والنوم والماء':'Fitness Zone Track logo'}
ORDER='data engine quotes fem lang look fig legal recipes app1 app2 app3 app4 player sport guide steps device notify app5'.split()
def src(f):
    s=open(f'/home/claude/src/{f}.js').read()
    return re.sub(r'(?m)^.*module\.exports.*$','',s) if f in('data','engine') else s
miss=[]
OV={'app3':{'متوسط البروتين':'Average protein'},'app4':{'متوسط البروتين':'Average protein'},'steps':{'خطوات':'Steps:'},'player':{'أنهيت المجموعة':'Finished set'},'engine':{}}
def tr(s,f=''):
    def r(m):
        x=m[0];k=x.strip();v=OV.get(f,{}).get(k,X.get(k,T.get(k)))
        if v is None:miss.append(k);return x
        if v=='=':return x
        i=x.index(k);return x[:i]+v+x[i+len(k):]
    return ext.SEG.sub(r,ext.strip_comments(s))
# أسماء يحفظها السجل: أصناف ورياضات ووصفات ووجبات
names={}
for k,f in lang.S:
    if f=='data':names[k]=T[k]
i0=[i for i,(k,f) in enumerate(lang.S)]
keep=set(k for k,_ in lang.S[0:130])|set(k for k,_ in lang.S[254:309])|{x for x in('مشي','جري','سباحة','كرة قدم','بادل','دراجة','رقص لياقة')}
keep|={k for k,_ in lang.S[392:404]}
nm={}
for k in keep:
    v=T.get(k)
    if not v or v=='=' or len(k)<3:continue
    nm[k]=v
    a=re.sub(r' \([^)]*\)','',k);b=re.sub(r' \([^)]*\)','',v)
    if a!=k:nm[a]=b
for bad in('كوب','حبة','بياض','شريحة','رغيف','مكيال','علبة','زبدية','ملعقة صغيرة','ملعقة كبيرة'):nm.pop(bad,None)
en=''
for f in ORDER:
    if f=='fem':en+="const isF=()=>(S?.p?.sex||W?.sex)==='f',femT=t=>t,femH=h=>h;\n";continue
    s=src(f)
    if f=='lang':s=s.replace('const EN=false;','const EN=true;').replace('/*NAMES*/{}',json.dumps(nm,ensure_ascii=False));en+=ext.strip_comments(s)+'\n';continue
    s=tr(s,f).replace('، ',', ').replace('،',',').replace('؟','?').replace('؛',';')
    s=re.sub(r"'ar-BH-u-ca-gregory-nu-'\+\([^)]*\)","'en-GB'",s).replace("'ar-BH-u-ca-gregory-nu-latn'","'en-GB'").replace('S.ui?.ar','false').replace('direction:rtl','direction:ltr')
    if f=='app1':
        a=re.search(r"nx:'([^']*)'",s)[1];b=re.search(r"pv:'([^']*)'",s)[1]
        s=s.replace("nx:'"+a+"'","nx:'@@'").replace("pv:'"+b+"'","pv:'"+a+"'").replace('@@',b)
        s="document.documentElement.lang='en';document.documentElement.dir='ltr';document.title='Fitness Zone Track';{const t=document.querySelector('#demo span'),b=document.querySelector('#demo button');t.textContent='This demo uses generated data and saves nothing.';b.textContent='Start with my data';[['.pb','Loading'],['#nav','Sections'],['#tabs','Quick navigation'],['#mot','Message of the day'],['#ply','Workout player'],['#dlg .ib','Close']].forEach(([q,l])=>document.querySelector(q)?.setAttribute('aria-label',l))}\n"+s
    if f=='app4':
        s=s.replace("x.direction='rtl'","x.direction='ltr'")
        i=s.index("T(s,x,y,o={}){");j=s.index("\n",i);line=s[i:j]
        s=s[:i]+line.replace("T(s,x,y,o={}){","T(s,x,y,o={}){const M=this.m;if(M){this.x.save();this.x.setTransform(1,0,0,1,0,0);x=1240-x;o={...o,a:{left:'right',right:'left',center:'center'}[o.a||'right']};}",1).replace('x=1240-x;','x=1240-x;',1).rstrip()[:-1]+";if(M)this.x.restore()}"+s[j:]
        s=s.replace("x.fillRect(0,0,...A4);","x.fillRect(0,0,...A4);this.m=1;x.setTransform(-1,0,0,1,1240,0);",1).replace("  chart(o){","  chart(o){const c=this.x;if(this.y+330>1670)this.add();this.x.save();this.x.setTransform(1,0,0,1,0,0);this.m=0;this.chart0(o);this.x.restore();this.m=1}\n  chart0(o){",1)
    if f=='app3':
        n0=s;s=s.replace("'1 year'","'Year'").replace("'day','days'","'day','Day'").replace(' 1 year',' years');print('kinds',n0!=s)
        s=re.sub(r'<button class="chip" data-a="digits".*?</button>','',s,count=1)
    en+=s+'\n'
ar=''.join((src(f).replace('/*NAMES*/{}',json.dumps({v:k for k,v in nm.items()},ensure_ascii=False)) if f=='lang' else src(f))+'\n' for f in ORDER)
W='const WEB=true;\n'
open('/home/claude/web/app.en.js','w').write('{'+W+en+'}');open('/home/claude/web/app.ar.js','w').write('{'+W+ar+'}')
left=[l for l in ext.segs(en) if not re.fullmatch(r'[\sاهي]*',l)]
print('missing',len(miss),miss[:12]);print('names',len(nm))
json.dump(miss,open('/home/claude/miss.json','w'),ensure_ascii=False)
