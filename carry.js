"use strict";
// 기록 옮기기: 저장한 인물을 긴 글(기록 글)로 꺼내어 다른 브라우저나 실행파일에 붙여 넣는다. pc.js 다음에 읽는다.
// 설정 창과 첫 화면에 단추를 붙인다. 들어오는 기록은 자리마다 따로 넣고, 덮인 기록은 'sanyang-old' 에 남긴다.
{const t=self.__t,HEAD='놀이기록1:',mk=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const KEY=/^sanyang-1(-\d{1,2})?$/;
const pipe=async(b,S)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(S)).arrayBuffer());
const good=s=>{try{const o=JSON.parse(s);return o&&o.v===1&&typeof o.lv==='number'&&typeof o.bag==='object'&&Array.isArray(o.own)?o:null}catch{return null}};
async function out(){if(t.S)t.save();const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(KEY.test(k)&&good(localStorage.getItem(k)))d[k]=localStorage.getItem(k)}
 if(!Object.keys(d).length)return'';const b=await pipe(new TextEncoder().encode(JSON.stringify(d)),new CompressionStream('gzip'));let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return HEAD+btoa(s)}
async function read(s){s=s.replace(/\s/g,'');if(!s.startsWith(HEAD))throw 0;const b=Uint8Array.from(atob(s.slice(HEAD.length)),c=>c.charCodeAt(0)),d=JSON.parse(new TextDecoder().decode(await pipe(b,new DecompressionStream('gzip')))),r={};
 for(const k in d)if(KEY.test(k)&&good(d[k]))r[k]=d[k];if(!Object.keys(r).length)throw 0;return r}
const name=(k,s)=>{const o=good(s);return`${o.trial?'시험용 ':''}${o.name||'이름 없음'} (공력 ${o.lv})`};
function put(d){t.pick();const old={};for(const k in d){old[k]=localStorage.getItem(k);localStorage.setItem(k,d[k])}localStorage.setItem('sanyang-old',JSON.stringify(old));START.screen('slots')}
function open(){let w=document.querySelector('#carry');w?.remove();w=mk('div');w.id='carry';w.style.cssText='position:fixed;inset:0;z-index:99;display:grid;place-items:center;background:rgba(10,8,6,.6)';
 const c=mk('section');c.style.cssText='box-sizing:border-box;width:min(520px,94vw);padding:16px;display:grid;gap:10px;background:#241c16;color:#eadfc4;border:2px solid #b08a4a;font:12px/1.6 Galmuri11,sans-serif';
 const h=mk('b','','기록 옮기기'),p=mk('p'),a=mk('textarea'),r=mk('div'),say=mk('p');p.style.margin=say.style.margin=0;say.setAttribute('role','status');a.rows=6;a.setAttribute('aria-label','기록 글');a.spellcheck=false;a.style.cssText='width:100%;box-sizing:border-box;resize:none;background:#120d0a;color:#eadfc4;border:1px solid #b08a4a;font:12px/1.4 monospace;user-select:text;-webkit-user-select:text';r.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
 p.textContent='꺼내기를 눌러 나온 글을 베낀 뒤, 옮길 곳에서 이 창을 열어 붙여 넣고 가져오기를 누르세요.';
 const shut=()=>{w.remove();document.querySelector('#play').focus({preventScroll:true})},bt=(n,f)=>{const b=mk('button','bt',n);b.style.cssText='min-height:28px;padding:0 12px;background:#3a2a20;color:#eadfc4;box-shadow:inset 0 0 0 1px #b08a4a';b.onclick=f;r.append(b);return b};let ready=null;
 bt('꺼내기',async()=>{const s=await out();if(!s){say.textContent='꺼낼 기록이 없어요.';return}a.value=s;a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}if(!ok)try{await navigator.clipboard.writeText(s);ok=true}catch{}say.textContent=ok?'기록 글을 베꼈어요. 옮길 곳에 붙여 넣으세요.':'위의 글을 모두 골라 베껴 주세요(Ctrl+C).'}).dataset.carry='out';
 const g=bt('가져오기',async()=>{if(ready){put(ready);w.remove();return}try{const d=await read(a.value),L=Object.keys(d).map(k=>{const now=localStorage.getItem(k);return name(k,d[k])+(now&&good(now)&&now!==d[k]?` ← 지금 있는 ${name(k,now)}을 덮어요`:'')});ready=d;say.style.whiteSpace='pre-line';say.textContent=L.join('\n')+'\n맞으면 한 번 더 누르세요.';g.textContent='이대로 가져오기'}catch{say.textContent='기록 글이 아니거나 중간이 잘렸어요. 처음부터 끝까지 다시 붙여 넣어 주세요.'}});g.dataset.carry='in';
 a.oninput=()=>{ready=null;g.textContent='가져오기';say.textContent=''};bt('닫기',shut);
 // 이 창이 열려 있는 동안 글쇠는 게임에 가지 않는다
 for(const n of['keydown','keyup','keypress'])w.addEventListener(n,e=>e.stopPropagation());self.addEventListener('keydown',function f(e){if(!w.isConnected){self.removeEventListener('keydown',f,true);return}if(e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();shut()}},true);
 c.append(h,p,a,r,say);w.append(c);(document.querySelector('#ov')||document.body).append(w);a.focus()}
const B=PC.WIN.set.b,b=mk('button','bt','기록 옮기기');b.dataset.carry='open';b.onclick=()=>open();B.append(b);
const H=document.querySelector('#hello'),hang=()=>{if(H.hidden||H.querySelector('[data-carry]')||!H.childElementCount)return;const b=mk('button','bt','다른 곳의 기록 가져오기');b.dataset.carry='open';b.onclick=()=>open();H.append(b)};new MutationObserver(hang).observe(H,{childList:true,attributes:true});hang();
self.CARRY={out,read,open}}
