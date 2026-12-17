import re,json,glob,collections
F=['data','engine','quotes','look','fig','legal','recipes','app1','app2','app3','app4','player','sport','guide','steps','device','notify','app5']
A=r'\u0621-\u064a\u064b-\u0652\u0670'
# مقطع نصي: يبدأ وينتهي بحرف أو علامة، لا يعبر الفواصل البرمجية
SEG=re.compile(r"[^<>{}`'\"|$\\\n]*["+A+r"][^<>{}`'\"|$\\\n]*")
def strip_comments(s):
    s=re.sub(r'/\*.*?\*/',lambda m:' ' if re.search('['+A+']',m[0]) else m[0],s,flags=re.S)
    s=re.sub(r'(?m)(^|\s)//[^\n]*$','',s);return s
def segs(s):return [m[0] for m in SEG.finditer(s)]
if __name__=='__main__':
    o=collections.OrderedDict();tot=0
    for f in F:
        s=strip_comments(open(f'/home/claude/src/{f}.js').read());n=0
        for x in segs(s):
            k=x.strip()
            if k not in o:o[k]=f;n+=1;tot+=len(k)
        print(f,n)
    print(len(o),tot);json.dump(list(o.items()),open('/home/claude/segs.json','w'),ensure_ascii=False)
