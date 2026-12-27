"use strict";
// 공력 80 시험용 인물. 몹과 맵을 바로 시험해 보는 자리로, 링크를 연 누구나 첫 화면에서 고를 수 있다. start.js 다음에 읽는다.
// 저장은 키우는 인물의 세 자리(0, 1, 2)와 따로 나라마다 한 자리(80, 81, 82)라 서로 건드리지 않는다. S.trial 이 있으면 세계 지도에서 바로 갈 수 있다.
self.TRIAL=(()=>{
const LV=80,SLOT={jo:80,mi:81,jp:82},T=()=>self.__t;
// 나라의 대장간에서 살 수 있는 가장 좋은 갑옷과, 무기 숙련 80짜리 무기를 갈래마다 한 자루씩. 모두 세 번 벼린 것
const WEAR={jo:{armor:'ar_brass',hat:'helm_brass',right:'b1_byeol',left:'l_shield'},mi:{armor:'m_ar_mail',hat:'m_helm_mail',right:'b2_eonwol'},jp:{armor:'j_ar_silver',hat:'j_helm_silver',right:'b1_bizen',left:'l_shield'}};
const FORGE=3,AB={weapon:80,fight:80,run:60,other:40},SK=70,ST={str:150,agi:85,vit:120,int:40};
const BAG={stew:60,tea:60,roast:40,iron:30},COIN=50000;
function make(n){const t=T(),R=RULES,q=START.NATION[n].m,W=WEAR[n],arms=ARMORY.TABLE.filter(w=>w.lv===LV).map(w=>w.id);
 const S=t.fresh({name:'시험',nation:n,sex:'m',face:LOOKS.plain(),eq:{hair:LOOKS.HAIR[n].m[0],top:q.top[0],bottom:q.bottom[0],shoes:q.shoes}}),own=[...new Set([...Object.values(W),...arms,'l_shield'])];
 S.trial=1;S.lv=LV;S.eq={...S.eq,...W};S.own.push(...own.filter(i=>!S.own.includes(i)));for(const i of own)S.up[i]=FORGE;
 for(const[k,a]of Object.entries(R.ability))S.ab[k]=[a.g==='무기'?AB.weapon:a.g==='전투'?AB.fight:k==='run'?AB.run:AB.other,0];for(const k in R.skill)S.sk[k]=[SK,0];
 S.st={...ST};S.pt=0;S.bag={...BAG};S.coin=COIN;[S.map,S.x,S.y]=START.NATION[n].home;return S}
const full=S=>{const t=T();S.hp=t.maxHp();S.ki=t.maxKi();t.save()};
function start(n,anew){const t=T(),i=SLOT[n];return!anew&&t.peek(i)?t.play(i):t.birth(i,make(n)).then(()=>full(t.S))}
// 인물 고르는 화면에서는 아래의 칸, 인물 만드는 화면에서는 위의 한 줄(slim)
function panel(H,slim){const t=T(),mk=(g,c,x)=>{const e=document.createElement(g);if(c)e.className=c;if(x!=null)e.textContent=x;return e},B=mk('section','card trial'),K=mk('div','k');
 if(slim)B.classList.add('slim');B.append(mk('b','',`공력 ${LV} 인물로 시험해 보기`));if(!slim)B.append(mk('span','','장비와 비기를 갖춘 인물로 센 적과 넓은 땅을 바로 둘러봐요. 지도(M)에서 원하는 곳으로 바로 갈 수 있고, 키우던 인물은 그대로 남아요.'));B.append(K);
 for(const[n,i]of Object.entries(SLOT)){const N=START.NATION[n].n,on=!!t.peek(i),b=mk('button','bt',on?`${N} 이어 하기`:`${N}으로 시작`);b.dataset.trial=n;b.onclick=()=>{b.disabled=true;start(n).catch(()=>{b.disabled=false;b.textContent='다시 눌러 주세요'})};K.append(b);
  if(on){const r=mk('button','bt no','처음 상태로');r.setAttribute('aria-label',`${N} 시험 인물을 처음 상태로`);r.dataset.anew=n;r.onclick=()=>{t.drop(i);const S=H.scrollTop;H.querySelector('.trial').replaceWith(panel(H,slim));H.scrollTop=S;H.querySelector(`[data-trial=${n}]`).focus({preventScroll:true})};K.append(r)}}
 return B}
// ---------- 바로 가기 ----------
// 그 맵에 들어설 자리: 자기 편 진영, 역참, 걸어 들어오는 길, 뱃길, 맵 아래 가운데 차례
function spot(k,S){const t=T(),R=RULES,jp=SIDES.of(S)==='jp',w=jp&&SIDES.wake[k];if(k==='haengju'&&!jp)return[k,3100,890];if(w&&w[0]===k)return w;
 const v=R.travel[k],at=v&&(jp&&v.jp?v.jp.at:v.at);if(at)return[k,...at];
 for(const L of Object.values(t.way.LINK))for(const l of L)if(l[4]===k)return[k,l[5],l[6]];
 const s=R.sail[k]||R.sail2[k];if(s)return[k,...s.at];const q=t.J.scenes[k];return[k,q.w/2,q.h-60]}
function go(k){const t=T();if(t.S?.trial&&!t.moving&&!t.P.down){t.show(null);t.trip(spot(k,t.S))}}
return{LV,SLOT,make,start,panel,spot,go}})();
