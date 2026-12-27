"use strict";
// 나라별 머리와 얼굴, 그리고 마을에서 머리를 만져 주는 사람. 그림은 character-design/pixel-source/looks.py
const LOOKS=(()=>{
const R=RULES,COST=20;
// base 는 캐릭터를 만들 때 고르는 넷, more 는 머리 만지는 사람에게만 부탁할 수 있는 것
const HAIR={
 jo:{n:'조선 머리',m:['hair_knot','jo_hair_chong','hair_b','hair_h'],f:['hair_a','hair_c','jo_hair_eon','jo_hair_saeng'],more:['hair_braid','hair_bun','hair_g','hair_d']},
 mi:{n:'명나라 머리',m:['mi_hair_cloth','mi_hair_crown','mi_hair_net','mi_hair_loose'],f:['m_hair_up','mi_hair_jeok','hair_i','mi_hair_side'],more:['m_hair_flower']},
 jp:{n:'일본 머리',m:['j_hair_mage','jp_hair_saka','hair_f','jp_hair_low'],f:['j_hair_miko','hair_e','jp_hair_kara','jp_hair_tama'],more:['j_hair_furi']}};
// 얼굴. 빈 칸('')은 아무것도 겹치지 않는다. 피부의 b 는 원래 색
const FACE=[
 ['skin','피부',[['a','고운 피부'],['b','보통 피부'],['c','볕에 탄 피부'],['d','구릿빛 피부']]],
 ['eyes','눈',[['eye_a','둥근 눈'],['eye_b','날카로운 눈'],['eye_c','처진 눈'],['eye_d','큰 눈'],['eye_e','가는 눈'],['eye_f','웃는 눈']]],
 ['brow','눈썹',[['','옅은 눈썹'],['brow_a','곧은 눈썹'],['brow_b','굵은 눈썹'],['brow_c','치켜 올린 눈썹'],['brow_d','처진 눈썹']]],
 ['beard','수염',[['','없음'],['beard_a','콧수염'],['beard_b','짧은 턱수염'],['beard_c','덥수룩한 수염'],['beard_d','까칠한 수염'],['beard_black','긴 턱수염']]]];
const plain=()=>({body:'skin_b',skin:'b',eyes:'eye_a',brow:'',beard:''}),pick=L=>L[Math.floor(Math.random()*L.length)];
const random=sex=>{const f=plain();for(const[k,,L]of FACE)f[k]=k==='beard'&&(sex==='f'||Math.random()<.5)?'':pick(L)[0];return f};
// 화면에 그릴 때 쓰는 차림: 입은 것 위에 얼굴을 더한다
const on=S=>S.face?{...S.eq,...S.face}:S.eq;
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
// 얼굴 고르기 줄들. f 를 바로 고치고 fn 을 부른다
function faces(f,sex,fn){const g=mk('div','fc');for(const[k,n,L]of FACE){if(k==='beard'&&sex==='f'){f.beard='';continue}const r=mk('div','st'),v=mk('b'),paint=()=>{v.textContent=(L.find(q=>q[0]===(f[k]||''))||L[0])[1]},go=d=>{const i=Math.max(0,L.findIndex(q=>q[0]===(f[k]||'')));f[k]=L[(i+d+L.length)%L.length][0];paint();fn()};
  r.append(mk('span','',n));for(const[d,s,t]of[[-1,'◀','이전'],[1,'▶','다음']]){const b=mk('button','bt',s);b.dataset.face=k+(d<0?'-':'+');b.setAttribute('aria-label',`${n} ${t}`);b.onclick=()=>go(d);r.append(b);if(d<0)r.append(v)}paint();g.append(r)}return g}
// 얼굴을 크게 본다
function zoom(c,o,d='d'){const b=c.getContext('2d');c.width=34;c.height=36;b.clearRect(0,0,34,36);const q={...o,right:undefined,left:undefined,back:undefined};b.drawImage(self.__t.bake(q,d,0),-57,-37)}
// 머리 고르는 칸: 도트를 두 배로 키운 머리 그림
function head(i,f){const c=mk('canvas'),b=c.getContext('2d');c.width=c.height=24;c.setAttribute('aria-hidden','true');b.drawImage(self.__t.bake({...plain(),...f,beard:'',hair:i},'d',0),-62,-39);return c}
// ---------- 마을에서 머리를 만져 주는 사람 ----------
const jo=(o={})=>({hair:'jo_hair_eon',top:'jeo_pink',bottom:'chima_navy',shoes:'flower',...o}),mi=(o={})=>({hair:'mi_hair_net',top:'m_brown',shoes:'m_cloth',...o}),jp=(o={})=>({hair:'jp_hair_saka',top:'j_hita_blue',bottom:'j_bag_brown',shoes:'j_zori',...o});
const FOLK=[
 {at:'town',id:'lk_town',n:'수모',x:470,y:450,wear:jo(),say:'혼례가 끊겨서 신부 머리 올릴 일이 없네요. 앉아요. 길 떠나는 사람 머리라도 단정해야지요.'},
 {at:'hanyang',id:'lk_hanyang',n:'수모',x:570,y:1370,wear:jo({top:'jeo_yellow',bottom:'chima_red'}),say:'신부를 꾸미던 손이에요. 요즘은 피란 가기 전에 곱게 빗어 달라는 이가 더 많답니다.'},
 {at:'pyongyang',id:'lk_pyongyang',n:'수모',x:1100,y:1190,wear:jo({top:'jeo_white'}),say:'머리 빗겨 줄 신부들이 다 흩어졌어요. 이제는 상 치르는 사람 머리를 풀어 주고, 다시 올려 주지요.'},
 {at:'uiju',id:'lk_uiju',n:'수모',x:800,y:1420,wear:jo({bottom:'chima_red'}),say:'남쪽에서 여기까지 머리 한 번 못 푼 사람이 많아요. 앉아요. 엉킨 것부터 풀어 줄게요.'},
 {at:'yoyang',id:'lk_yoyang',n:'대조',x:820,y:1036,wear:mi(),say:'강을 건너기 전에 다들 머리를 빗고 가오. 집에서 보던 얼굴로 가고 싶다더군. 앉으시오.'},
 {at:'tsushima',id:'lk_tsushima',n:'가미유이',x:1010,y:990,wear:jp(),say:'한 푼이면 됩니다. 투구를 오래 쓰면 이마가 짓물러서, 배 타기 전에 다들 밀고 가지요.'},
 {at:'nagoya',id:'lk_nagoya',n:'가미유이',x:966,y:1582,wear:jp({top:'j_hita_black'}),say:'진영마다 불려 다니느라 빗이 닳았습니다. 죽을 자리에서도 머리는 단정해야 한답니다.'}];
for(const f of FOLK){R.folk.push({r:0,svc:['hair'],...f});const T=TOWNS.town[f.at];T?.guide.push([{수모:'수모의 집 앞',대조:'이발하는 곳',가미유이:'머리 묶는 곳'}[f.n],'머리와 얼굴 바꾸기',f.id])}
// 머리는 이제 가게에서 팔지 않고 이 사람들이 해 준다
for(const f of R.folk)if(f.sell)f.sell=f.sell.filter(i=>!/hair_/.test(i));
let W=null;
function shop(B,n,redraw){const t=self.__t,S=t.S,G=t.J.gear.items;if(!W||W.S!==S||W.n!==n)W={S,n,hair:S.eq.hair,face:{...(S.face||plain())},d:0};
 const D='drul',box=mk('div','lk'),V=mk('div','view'),c=mk('canvas'),z=mk('canvas'),O=mk('div','ops'),end=mk('div','end'),now=JSON.stringify([S.eq.hair,S.face||plain()]);c.width=74;c.height=90;z.className='zoom';
 const pay=mk('button','bt on'),show=()=>{const o={...S.eq,hair:W.hair,...W.face};if(!W.hat)delete o.hat;const b=c.getContext('2d');b.clearRect(0,0,74,90);const d=D[W.d];b.save();if(d==='l'){b.translate(74,0);b.scale(-1,1)}b.drawImage(t.bake(o,d,0),-37,-14);b.restore();zoom(z,o);const same=JSON.stringify([W.hair,W.face])===now;pay.textContent=same?'바꾼 곳이 없어요':`이대로 부탁하기 (${COST}냥)`;pay.disabled=same||S.coin<COST;for(const q of O.querySelectorAll('[data-hair]'))q.setAttribute('aria-pressed',q.dataset.hair===W.hair)};
 const turn=mk('div','k');for(const[s,x]of[[-1,'◀'],[1,'▶']]){const b=mk('button','bt',x);b.setAttribute('aria-label',s<0?'왼쪽으로 돌리기':'오른쪽으로 돌리기');b.onclick=()=>{W.d=(W.d+s+4)%4;show()};turn.append(b)}
 if(S.eq.hat){const b=mk('button','bt','쓰개');b.setAttribute('aria-pressed',!!W.hat);b.onclick=()=>{W.hat=!W.hat;b.setAttribute('aria-pressed',W.hat);show()};turn.append(b)}V.append(z,c,turn);
 for(const H of Object.values(HAIR)){O.append(mk('span','nm',H.n));const g=mk('div','k');for(const i of[...H.m,...H.f,...H.more]){const b=mk('button','cell');b.append(head(i,W.face));b.dataset.hair=i;b.dataset.tip=b.title=G[i].n;b.setAttribute('aria-label',G[i].n);b.onclick=()=>{W.hair=i;show()};g.append(b)}O.append(g)}
 O.append(mk('span','nm','얼굴'),faces(W.face,S.sex,show));
 pay.dataset.do='hair';pay.onclick=()=>{if(S.coin<COST)return;S.coin-=COST;S.eq.hair=W.hair;S.own=S.own.filter(i=>G[i]?.s!=='hair').concat(W.hair);S.face={...W.face};W=null;t.say('머리와 얼굴을 새로 다듬었어요');t.save();redraw()};
 const no=mk('button','bt','되돌리기');no.onclick=()=>{W=null;redraw()};end.append(pay,no);if(S.coin<COST)end.append(mk('span','nm','엽전이 모자라요'));box.append(V,O);B.append(box,end);show()}
return{HAIR,FACE,COST,plain,random,on,faces,zoom,head,shop,FOLK}})();
