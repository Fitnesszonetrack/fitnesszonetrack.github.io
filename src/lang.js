/* ===== اللغة ===== */
const EN=false;
/* أسماء محفوظة في السجل بلغة أخرى: تُعرض بلغة الواجهة الحالية */
const NMX=/*NAMES*/{};
const nmK=Object.keys(NMX).sort((a,b)=>b.length-a.length),nmS=x=>{const t=x.trim();if(NMX[t])return x.replace(t,()=>NMX[t]);if(!nmK.length)return x;return x.split(/(، |, | و | and | \+ |:\s)/).map(p=>{const q=p.trim();return NMX[q]?p.replace(q,()=>NMX[q]):p}).join('')};
const nmT=EN?/[\u0621-\u064a]/:/[A-Za-z]{3}/,tx=h=>nmK.length&&nmT.test(h)?h.replace(/(<textarea[\s\S]*?<\/textarea>|<bdi data-u>[\s\S]*?<\/bdi>)|>([^<]+)(?=<)/g,(m,k,t)=>k||(nmT.test(t)?'>'+nmS(t):m)).replace(/aria-label="([^"]*)"/g,(m,t)=>nmT.test(t)?`aria-label="${nmS(t).replace(/^(\S+) (.+)$/,(_,a,b)=>a+' '+(NMX[b]||b))}"`:m):h;
const fem=h=>tx(femH(h));
const langBtn=c=>WEB?`<button class="${c}" data-a="lang" lang="${EN?'ar':'en'}">${EN?'العربية':'English'}</button>`:'';
const langTop=(c='')=>WEB?`<button class="ib lng ${c}" data-a="lang" lang="${EN?'ar':'en'}" aria-label="${EN?'العربية':'English'}" title="${EN?'العربية':'English'}"><span>${EN?'ع':'EN'}</span></button>`:'';
const RKEY='fz-re';
const langGo=async()=>{try{localStorage.setItem('fz-lang',EN?'ar':'en');if(scr==='app'&&pid&&S.p&&mode!=='demo')sessionStorage.setItem(RKEY,JSON.stringify({pid,at:Date.now()}))}catch{}await flush();location.reload()};
/* بعد تبديل اللغة نعود إلى الحساب نفسه دون إدخال الرقم مرة ثانية */
const langBack=()=>{try{const j=JSON.parse(sessionStorage.getItem(RKEY)||'null');sessionStorage.removeItem(RKEY);return j&&Date.now()-j.at<20000?{pid:j.pid,V:{}}:null}catch{return null}};
