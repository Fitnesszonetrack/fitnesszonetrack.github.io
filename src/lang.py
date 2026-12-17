import json,re,sys
sys.path.insert(0,'/home/claude');import ext
S=json.load(open('segs.json'));T={};bad=[]
blk=[];cur=None
for f in('tr/a.txt','tr/b.txt'):
    for l in open(f).read().split('\n'):
        if l.startswith('@'):blk.append([int(l[1:]),[]])
        elif blk and not(l=='' ):blk[-1][1].append(l)
for i,(st,ls) in enumerate(blk):
    nx=blk[i+1][0] if i+1<len(blk) else len(S)
    if st+len(ls)!=nx:bad.append((st,len(ls),nx-st))
    for j,x in enumerate(ls):
        if st+j<len(S):T[S[st+j][0]]=x
if __name__=='__main__':
    print('bad blocks',bad)
    for k,v in T.items():
        if re.search(r"['\"`$\\|<>{}]",v) and v!='=' and 'x[1]' not in v and 'done.add' not in v and not v.startswith('I understand) '):print('CHAR',k[:40],v[:60])
