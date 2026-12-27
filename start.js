// 캐릭터 고르기와 만들기, 나라별 튜토리얼. 나라마다 배경과 말은 달라도 배우는 순서와 받는 물건은 같다.
// 나라를 더하거나 도착 마을을 바꾸려면 NATION 만 고친다. home 의 지역이 data.json 에 없으면 그 나라는 잠긴다.
const START=(()=>{
const NATION={
 jo:{n:'조선',say:'불탄 마을을 등지고 산길로 피란을 떠나요.',home:['town',440,950],arrive:'읍성 마을',at:[540,1490],
  m:{top:['jeo_white','jeo_black','jeo_yellow','jeo_pink'],bottom:['baji'],shoes:'straw'},f:{top:['jeo_yellow','jeo_white','jeo_pink','jeo_black'],bottom:['chima_red','chima_pink','chima_navy','baji'],shoes:'flower'},
  sword:['w_sword','낡은 환도'],vest:['k_3_vest','낡은 전복 조끼'],beast:['dog2','굶주린 들개',48],foe:[[640,880],[560,770]],spot:[474,1132,'버려진 짐수레'],top:560,sky:'fog',
  t:['뒤쪽 마을은 어젯밤에 탔어요. 산길을 따라 위로 걸으세요.','날이 밝기 전에 고개에 닿아야 해요.','길가에 버려진 짐수레가 있어요. 쓸 만한 것이 남아 있을지 몰라요.','굶주린 들개가 길을 막았어요.','고개 아래 모닥불 곁에 피란민들이 쉬고 있어요.','고개를 넘으면 읍성 마을이에요.'],
  folk:[{n:'늙은 피란민',x:392,y:636,d:'r',wear:{hair:'hair_h',hat:'band',top:'jeo_white',bottom:'baji',shoes:'straw'},say:'불 좀 쬐고 가게. 아랫마을은 다 탔다더군. 고개만 넘으면 읍성 마을이야. 성벽이 있으니 거기는 아직 괜찮을 걸세. 주먹밥이 몇 덩이 남았네. 먹어야 걷지.'},
   {n:'아이를 재우는 아낙',x:352,y:640,wear:{hair:'hair_bun',top:'jeo_white',bottom:'chima_navy',shoes:'straw'},say:'아이가 이제야 잠들었어요. 목소리를 조금만 낮춰 주세요.'},
   {n:'수레를 버린 사내',x:508,y:612,wear:{hair:'hair_knot',top:'jeo_black',bottom:'baji',shoes:'straw'},say:'바퀴가 빠졌는데 고칠 틈이 없었소. 거기 남은 것은 가져다 쓰시오. 이제 우리 것도 아니오.'}]},
 jp:{n:'일본',say:'징집병을 실은 배가 풍랑에 부서져 쓰시마 바닷가에 닿아요.',home:['tsushima',250,668],arrive:'쓰시마',at:[480,1306],
  m:{top:['j_hita_blue','j_hita_black','j_haori'],bottom:['j_bag_brown','j_bag_blue','j_hak_gray'],shoes:'j_zori'},f:{top:['j_miko','j_haori','j_hita_blue'],bottom:['j_hak_red','j_hak_teal','j_hak_gray'],shoes:'j_zori'},
  sword:['j_katana','낡은 일본도'],vest:['j_a3_arm','낡은 졸병 갑옷'],beast:['boar','굶주린 멧돼지',44],foe:[[640,900],[560,760]],spot:[500,1166,'떠밀려 온 짐'],top:550,sky:'rain',
  t:['배는 바위에 걸려 부서졌어요. 바닷가를 벗어나 위로 걸으세요.','비가 그치지 않아요. 몸이 식기 전에 서둘러야 해요.','배에서 떠밀려 온 짐이 쌓여 있어요. 쓸 만한 것이 남아 있을지 몰라요.','굶주린 멧돼지가 길을 막았어요.','살아남은 이들이 모닥불 곁에 모여 있어요.','도리이를 지나면 쓰시마 고을이에요.'],
  folk:[{n:'늙은 뱃사공',x:420,y:634,d:'r',wear:{hair:'j_hair_mage',top:'j_hita_black',bottom:'j_bag_brown',shoes:'j_zori',back:'j_mino'},say:'살았구나. 배는 바위에 걸려 갈라졌다. 여기까지 걸어온 건 우리뿐이야. 저 도리이를 지나면 쓰시마 고을이다. 먹어라. 젖은 주먹밥이라도 속에 넣어야 걷는다.'},
   {n:'젖은 졸병',x:388,y:600,wear:{hair:'j_hair_mage',hat:'j_a3_hat',top:'j_a_kote',bottom:'j_a_pants',shoes:'j_sune'},say:'바다를 본 것도, 배를 탄 것도 처음이었습니다. 고향 논에는 아직 벼가 서 있을 겁니다.'},
   {n:'창을 잃은 졸병',x:514,y:620,wear:{hair:'hair_h',top:'j_hita_blue',bottom:'j_bag_blue',shoes:'j_zori'},say:'짐은 마음대로 뒤지십시오. 주인들은 아직 물에서 나오지 않았습니다.'}]},
 mi:{n:'명나라',say:'조선을 도우러 가는 원군에서 뒤처져 눈길을 걸어요.',home:['yoyang',750,1640],arrive:'요양',at:[560,1470],
  m:{top:['m_brown','m_zhan','m_a3_top','m_a2_top'],bottom:['m_a_pants'],shoes:'m_cloth'},f:{top:['m_furcoat','m_ao_red','m_a3_top'],bottom:['m_ma_red','m_ma_navy','m_ma_blue'],shoes:'flower'},
  sword:['w_sword','낡은 요도'],vest:['m_a3_arm','낡은 군졸 조끼'],beast:['wolf','야윈 늑대',48],foe:[[470,860],[580,740]],spot:[560,1124,'눈에 빠진 군량 수레'],top:560,sky:'snow',
  t:['본대는 어제 이 길을 지나갔어요. 바퀴 자국을 따라 위로 걸으세요.','눈이 자국을 덮기 전에 따라붙어야 해요.','군량 수레가 눈에 빠져 버려져 있어요. 쓸 만한 것이 남아 있을지 몰라요.','야윈 늑대가 길을 막았어요.','먼저 간 군사들의 야영지에 불이 남아 있어요.','고개를 넘으면 요양이에요.'],
  folk:[{n:'발이 언 노병',x:650,y:640,d:'r',wear:{hair:'hair_knot',hat:'m_a3_hat',top:'m_a3_top',bottom:'m_a_pants',shoes:'m_a3_shoes'},say:'본대는 벌써 고개를 넘었네. 나는 발이 얼어 더 못 가. 요양까지는 얼마 남지 않았어. 식은 주먹밥이라도 들고 가게. 눈길에서는 배고픈 사람부터 쓰러지네.'},
   {n:'불을 지키는 군졸',x:722,y:626,wear:{hair:'hair_h',hat:'m_a3_hat',top:'m_a2_top',bottom:'m_a_pants',armor:'m_a3_arm',shoes:'m_a3_shoes'},say:'불이 꺼지면 다 죽습니다. 그래서 아무도 자지 않습니다.'},
   {n:'편지를 쥔 군졸',x:610,y:650,wear:{hair:'mi_hair_net',top:'m_a3_top',bottom:'m_a_pants',sash:'m_a3_sash',shoes:'m_a3_shoes'},say:'글을 아십니까? 아니, 됐습니다. 도착하면 쓰겠습니다.'}]}};
// 배우는 순서. k 는 누르는 키, i 는 나라별 말(t)의 몇 번째인지
const LESSON=[
 {n:'걷기',i:0,k:[['방향키'],['W','A','S','D']],say:'키를 눌러 걸어요. 땅을 눌러도 그리로 걸어가요.'},
 {n:'달리기',i:1,k:[['Shift'],['R']],say:'Shift를 누른 채 걸으면 달려요. R은 계속 달리기를 켜고 꺼요.'},
 {n:'뒤지기',i:2,k:[['E']],say:'느낌표가 뜬 곳으로 가까이 가서 E를 누르세요.'},
 {n:'입기',i:2,k:[['I']],say:'I를 눌러 가방을 열고, 칼과 갑옷을 오른쪽 단추로 누르면 걸쳐요.',s2:'칼과 갑옷을 찾았어요.'},
 {n:'공격',i:3,k:[['긴 글쇠']],say:'맨 아래 긴 글쇠(Space)로 가까운 상대를 공격해요. 상대 머리에 노란 느낌표가 뜨면 옆으로 비키세요.'},
 {n:'비기',i:3,k:[['1']],say:'일섬을 배웠어요. 상대 가까이에서 1을 누르세요. 비기는 파란 기력을 써요.',s2:'한 마리가 더 있어요.'},
 {n:'말 걸기',i:4,k:[['E']],say:'느낌표가 뜬 사람에게 다가가 E를 누르세요.'},
 {n:'먹기',i:4,k:[['F']],say:'F를 누르면 먹어서 생명력을 채워요.',s2:'오래 걸어 기운이 떨어졌어요. 주먹밥을 먹으세요.'},
 {n:'길 떠나기',i:5,k:[],say:'길을 따라 위쪽 끝까지 가면 돼요. 바깥에서는 쓰러뜨린 상대가 물건을 떨어뜨려요. 가까이에서 E를 누르면 주워요.'}];
const R=RULES,T=()=>self.__t,tid=k=>'tut_'+k,nat=k=>k.slice(4),old=(k,i)=>`old_${k}_${i}`;
R.tut={};SKY.fix={};
for(const[k,N]of Object.entries(NATION)){const id=tid(k),mob='tm_'+k;R.tut[id]={wake:[id,N.folk[0].x+30,N.folk[0].y+30]};R.spawn[id]=[];R.herbs[id]=[];SKY.area[id]=[0];SKY.fix[id]=N.sky;
 R.mob[mob]={h:44,n:N.beast[1],lv:1,hp:34,atk:5,sp:62,sight:150,range:26,wind:.75,rush:140,xp:0,rad:13,late:1e9};
 R.weapon[old(k,'sword')]={ab:'blade',atk:9,r:34,t:.58,m:'swing'};R.def[old(k,'vest')]=4;R.price[old(k,'sword')]=R.price[old(k,'vest')]=20;
 N.folk.forEach((f,i)=>{const F={r:0,...f,at:id,id:id+'_'+i,chat:'hi'};R.folk.push(F);TALKS.side[F.id]=[{id:'hi',keep:1,q:'',say:f.say,fx:i?null:c=>{const s=c.S.tut;if(!s||s.food)return null;s.food=1;return{item:{onigiri:3}}}}]})}
{const at=SKY.at;SKY.at=(d,k)=>SKY.fix[k]||at.call(SKY,d,k)}
// 낡은 장비와 튜토리얼 짐승은 있는 그림을 빌려 쓴다
function init(J){const G=J.gear;for(const[k,N]of Object.entries(NATION)){for(const q of[N.m,N.f])for(const p of['top','bottom'])q[p]=q[p].filter(i=>G.items[i]);for(const w of['sword','vest']){const[src,n]=N[w],id=old(k,w);for(const p of['','s_','e_'])if(G.items[p+src]){G.items[p+id]={...G.items[p+src],n};G.data[p+id]=G.data[p+src]}}J.beast.kind['tm_'+k]=J.beast.kind[N.beast[0]];R.mob['tm_'+k].h=N.beast[2]}}
const isOpen=k=>!!T().J.scenes[NATION[k].home[0]],home=S=>NATION[S?.nation]?.home[0]||'town';
// 튜토리얼을 마치거나 건너뛰면 누구나 똑같은 몸과 짐으로 세계에 들어간다
function finish(S){const k=S.nation,a=old(k,'sword'),b=old(k,'vest');delete S.tut;for(const i of[a,b])if(!S.own.includes(i))S.own.push(i);S.eq={...S.eq,right:S.eq.right||a,armor:S.eq.armor||b};
 S.ab={blade:[5,0]};S.sk={s_blade:[1,0]};S.bag={roast:3,onigiri:3};S.coin=120;S.lv=1;S.xp=0;S.kills={};S.cnt={};S.fame=0;S.fv=2;S.tt={};S.title=null;S.aff={};S.gift={};S.talk={f:{},seen:{},got:{},who:{}};S.q={};S.fall=[];S.hp=68;S.ki=33;return S}
let hail=0;
function leave(){const t=T(),S=t.S;if(t.moving)return;const H=NATION[S.nation].home;finish(S);S.hp=t.maxHp();S.ki=t.maxKi();if(t.open)t.show(null);hail=1;t.hop([...H])}
// ---------- 튜토리얼 진행 ----------
let acc=0,wait=0,px=0,py=0;const step=(S,s)=>{S.tut.s=s;acc=wait=0;if(s===5){S.ab.blade=[5,0];S.sk.s_blade??=[1,0];S.ki=T().maxKi()}if(s===7)S.hp=Math.min(S.hp,Math.round(T().maxHp()*.55))};
const spotOf=key=>{const S=T()?.S;if(!R.tut[key]||S?.tut?.s!==2)return[];const N=NATION[nat(key)];return[SPOT[key]??={spot:1,x:N.spot[0],y:N.spot[1],use:N.spot[2]+' 뒤지기'}]},SPOT={};
function touch(){const t=T(),S=t.S;t.work({dur:1.2,cells:[16,17],end(){if(S.tut?.s!==2)return;const k=S.nation;for(const w of['sword','vest'])if(!S.own.includes(old(k,w)))S.own.push(old(k,w));t.say(`${NATION[k].sword[1]}${k==='jo'?'과':'와'} ${NATION[k].vest[1]}${/끼$/.test(NATION[k].vest[1])?'를':'을'} 찾았어요`);step(S,3)}})}
function tick(dt){const t=T(),S=t.S;if(!S)return;const key=t.key;if(!R.tut[key]){if(hail&&!t.moving){hail=0;const N=NATION[S.nation];t.say(`${N.arrive}에 닿았어요. N을 누르면 마을 안내가 열려요`,1)}panel(null);return}
 const q=S.tut;if(!q){panel(null);return}const P=t.P,N=NATION[nat(key)],mv=Math.hypot(P.x-px,P.y-py);px=P.x;py=P.y;for(const m of t.E)if(m.dead>.9)m.done=1;
 if(q.s===0){if(mv<20)acc+=mv;if(acc>150)step(S,1)}
 else if(q.s===1){if(P.go&&P.run&&mv<20)acc+=mv;if(acc>260)step(S,2)}
 else if(q.s===3){if(S.eq.right===old(S.nation,'sword')&&S.eq.armor===old(S.nation,'vest'))step(S,4)}
 else if(q.s===5&&P.cd.s_blade>0)step(S,6);
 else if(q.s===6&&q.food&&t.open!=='chat')step(S,7);
 else if(q.s===7){S.hp=Math.min(S.hp,t.maxHp()*.8);if(P.full>0||!S.bag.onigiri)step(S,8)}
 // 싸움을 배우는 동안에는 상대가 늘 하나 있다
 if(q.s===4||q.s===5){if(!t.E.some(m=>!m.dead)){if(q.s===4&&wait<0){step(S,5);wait=1.1}else if((wait-=dt)<=0){const a=N.foe[q.s-4];t.add('tm_'+S.nation,...a);wait=q.s===4?-1:1.5}}}
 panel(q.s,N)}
// 지금 가야 할 곳: 머리 위에 느낌표가 뜨고, 화면 밖이면 가장자리에 뜬다
function mark(){const t=T(),S=t.S,k=t.key,s=S?.tut?.s;if(!R.tut[k]||s==null)return null;const N=NATION[nat(k)];if(s===2)return{x:N.spot[0],y:N.spot[1]-20,n:spotOf(k)[0]};if(s===4||s===5){const m=t.E.find(m=>!m.dead);return m&&m.st!=='wind'&&Math.hypot(m.x-t.P.x,m.y-t.P.y)>150?{x:m.x,y:m.y-30,n:m}:null}if(s===6){const n=t.H.find(n=>n.id===k+'_0');return n&&{x:n.x,y:n.y-66,n}}if(s===8)return{x:N.top,y:40};return null}
// ---------- 가르치는 창 ----------
const mk=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e},$=q=>document.querySelector(q);
let box,skip,was='';function panel(s,N){if(!box){if(s==null)return;box=mk('section');box.id='tu';box.setAttribute('aria-live','polite');skip=mk('button','bt','첫걸음 건너뛰기');skip.id='tuskip';skip.dataset.tip='첫걸음 건너뛰기\n같은 칼과 갑옷, 주먹밥을 받고 바로 마을에서 시작해요';skip.onclick=()=>{leave();$('#play').focus({preventScroll:true})};$('#pc').append(skip);$('#ov').append(box)}
 const off=s==null||T().open==='chat';box.hidden=off;skip.hidden=s==null;document.body.classList.toggle('tuwear',s===3);if(s==null){was='';return}const k=N.n+s;if(k===was)return;was=k;const L=LESSON[s];box.textContent='';
 const h=mk('header');h.append(mk('b','',L.n),mk('span','',`${s+1} / ${LESSON.length}`));const K=mk('div','ks');L.k.forEach((g,i)=>{if(i)K.append(mk('small','','또는'));for(const c of g)K.append(mk('kbd','',c))});box.append(h,mk('p','',L.s2||N.t[L.i]));if(L.k.length)box.append(K);box.append(mk('p','d',L.say))}
// ---------- 캐릭터 고르기, 만들기 ----------
let now=null,timer=0,ang=0;const COUNT=3;
function face(c,on,d='d',f=0){const b=c.getContext('2d');b.clearRect(0,0,74,90);if(d==='l'){b.save();b.translate(74,0);b.scale(-1,1)}b.drawImage(T().bake(on,d,f),-37,-14);if(d==='l')b.restore()}
const pic=()=>{const c=mk('canvas');c.width=74;c.height=90;c.setAttribute('aria-hidden','true');return c};
function screen(mode){const H=$('#hello'),t=T();clearInterval(timer);H.hidden=false;H.textContent='';const L=[...Array(COUNT).keys()].map(i=>t.peek(i));if(mode!=='make'&&L.some(Boolean)){H.style.backgroundImage='linear-gradient(rgba(14,14,18,.66),rgba(14,14,18,.66)),url(open_all.jpg)';slots(H,L)}else make(H,Math.max(0,typeof now==='number'?now:L.findIndex(s=>!s)),L.some(Boolean));const sl=H.querySelector('.sl');sl?H.append(TRIAL.panel(H)):H.prepend(TRIAL.panel(H,1))}
function slots(H,L){const t=T(),W=mk('div','sl');H.append(mk('h1','','누구로 할까요?'),W);L.forEach((s,i)=>{const d=mk('article','card');if(s){const c=pic();face(c,LOOKS.on(s));d.append(c);if(s.name)d.append(mk('b','',s.name));else{const n=mk('input');n.maxLength=6;n.placeholder='이름 짓기';n.setAttribute('aria-label','이름');n.onchange=()=>t.label(i,n.value.trim().slice(0,6));d.append(n)}
   d.append(mk('span','',`${NATION[s.nation||'jo'].n}, 공력 ${s.lv}`),mk('span','d',`엽전 ${s.coin.toLocaleString()}냥`));const go=mk('button','bt on','이어 하기');go.dataset.slot=i;go.onclick=()=>{go.disabled=true;t.play(i).catch(()=>{go.disabled=false;go.textContent='다시 눌러 주세요'})};const x=mk('button','bt no','지우기');let sure=0;x.onclick=()=>{if(!sure){sure=1;x.textContent='정말 지우기';return}t.drop(i);screen('slots')};d.append(go,x)}
  else{d.append(mk('div','none','빈 자리'));const b=mk('button','bt on','새 인물 만들기');b.dataset.make=i;b.onclick=()=>{now=i;screen('make')};d.append(b)}W.append(d)});H.querySelector('.bt').focus({preventScroll:true})}
function make(H,slot,back){const t=T(),C={name:'',nation:'jo',sex:'m',face:LOOKS.plain()},preset=()=>{const q=NATION[C.nation][C.sex];C.eq={hair:LOOKS.HAIR[C.nation][C.sex][0],top:q.top[0],bottom:q.bottom[0],shoes:q.shoes};if(C.sex==='f')C.face.beard=''};preset();
 const F=mk('div','mk'),V=mk('div','view'),c=pic(),z=mk('canvas','zoom'),O=mk('div','ops'),turn=mk('div','k');V.append(z,c,turn);let d=0;const D='drul';for(const[s,n]of[[-1,'◀'],[1,'▶']]){const b=mk('button','bt',n);b.setAttribute('aria-label',s<0?'왼쪽으로 돌리기':'오른쪽으로 돌리기');b.onclick=()=>{d=(d+s+4)%4;show()};turn.append(b)}
 let f=0;const still=matchMedia('(prefers-reduced-motion:reduce)').matches,show=()=>{const o={...C.eq,...C.face};face(c,o,D[d],still?0:1+f%6);LOOKS.zoom(z,o)};timer=setInterval(()=>{if(H.hidden){clearInterval(timer);return}f++;show()},130);
 const say=mk('p','say'),row=(name,...k)=>{const r=mk('div','row');r.append(mk('span','',name),...k);O.append(r);return r},group=(L,get,set)=>{const g=mk('div','k');for(const[v,n,off]of L){const b=mk('button','bt',n);b.dataset.v=v;b.disabled=!!off;b.onclick=()=>{set(v);paint()};b._on=()=>get()===v;g.append(b)}return g},cells=(L,s)=>{const g=mk('div','k');for(const i of L){const b=mk('button','cell');b.append(s==='hair'?LOOKS.head(i):t.icon(i));b.dataset.v=i;b.dataset.tip=b.title=t.nm(i);b.setAttribute('aria-label',t.nm(i));b.onclick=()=>{C.eq[s]=i;paint()};b._on=()=>C.eq[s]===i;g.append(b)}return g};
 const I=mk('input');I.maxLength=6;I.placeholder='6자까지';I.setAttribute('aria-label','이름');I.oninput=()=>{C.name=I.value};
 row('이름',I);row('나라',group(Object.entries(NATION).map(([k,N])=>[k,isOpen(k)?N.n:N.n+' (준비 중)',!isOpen(k)]),()=>C.nation,v=>{C.nation=v;preset();dress()}));O.append(say);row('성별',group([['m','남자'],['f','여자']],()=>C.sex,v=>{C.sex=v;preset();dress()}));const X=mk('div','ops');O.append(X);
 const dress=()=>{X.textContent='';const q=NATION[C.nation][C.sex],hr=mk('div','row');hr.append(mk('span','','머리'),cells(LOOKS.HAIR[C.nation][C.sex],'hair'));X.append(hr);for(const[s,n]of[['top','윗옷'],['bottom','아래옷']])if(q[s].length>1){const r=mk('div','row');r.append(mk('span','',n),cells(q[s],s));X.append(r)}const fr=mk('div','row'),dice=mk('button','bt','아무렇게나');dice.dataset.do='dice';dice.onclick=()=>{C.face=LOOKS.random(C.sex);dress();show()};fr.append(mk('span','','얼굴'),LOOKS.faces(C.face,C.sex,show),dice);X.append(fr);X.append(mk('p','say','다른 머리는 마을에서 머리 만지는 사람에게 부탁할 수 있어요.'));for(const b of O.querySelectorAll('button'))if(b._on)b.setAttribute('aria-pressed',b._on())},paint=()=>{for(const b of O.querySelectorAll('button'))if(b._on)b.setAttribute('aria-pressed',b._on());say.textContent=NATION[C.nation].say;H.style.backgroundImage=`linear-gradient(rgba(14,14,18,.6),rgba(14,14,18,.6)),url(open_${C.nation}.jpg)`;show()};
 const E=mk('div','end'),go=(tut,b)=>{b.disabled=true;const N=NATION[C.nation],S=t.fresh({...C,name:(I.value.trim()||'무명').slice(0,6)});if(tut){S.tut={s:0};S.bag={};S.map=tid(C.nation);[S.x,S.y]=N.at;S.day=.225}else{finish(S);[S.map,S.x,S.y]=N.home;hail=1}t.birth(slot,S).catch(()=>{hail=0;b.disabled=false;b.textContent='다시 눌러 주세요'})};
 for(const[n,v,cl]of[['첫걸음부터 시작',1,'bt on'],['첫걸음 없이 시작',0,'bt']]){const b=mk('button',cl,n);b.dataset.go=v;b.onclick=()=>go(v,b);E.append(b)}if(back){const b=mk('button','bt','뒤로');b.dataset.back=1;b.onclick=()=>{now=null;screen('slots')};E.append(b)}
 F.append(V,O);const B=mk('div','mkbox');B.append(mk('h1','','인물 만들기'),F,E);H.append(B);dress();paint();I.focus({preventScroll:true})}
addEventListener('keydown',e=>{if(e.code==='Escape'&&!e.repeat&&!e.isComposing&&!$('#hello').hidden)$('#hello [data-back]')?.click()});
return{NATION,LESSON,init,home,finish,leave,tick,mark,touch,spots:spotOf,screen,isOpen}})();
