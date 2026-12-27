"use strict";
// 새 장수 여섯 사람과, 일본 캐릭터가 행주산성을 오르는 싸움. lands.js 다음, game.js 앞에 읽는다.
// 장수는 WEAR 에 적은 옷이 gear.json 에 모두 있을 때만 맵에 선다. 드랍과 옷의 방어, 값, 무기의 세기도 그때 저절로 만들어진다.
{
const R=RULES,o=R.drop.odds,OUT=1412,IN=1002,RA=2760,RB=1960;   // 행주산성의 두 목책과 비탈. siege.js, haengju.py 와 같은 수
// ---------- 옷 ----------
// 부위: 옷 이름. 신발처럼 다른 사람도 신는 것은 COMMON 에 적으면 떨어뜨리지 않는다. 손에 드는 것은 right 나 left
const WEAR={
 yujeong:{hair:'hair_knot',hat:'m_helm_yu',top:'m_robe_yu',armor:'m_ar_yu',sash:'m_belt',shoes:'boots',right:'m_yudo',beard:'beard_yu',brow:'brow_shin'},
 dongilwon:{hair:'hair_knot',hat:'m_helm_dong',top:'m_robe_dong',armor:'m_ar_dong',sash:'m_powder',shoes:'boots',back:'m_flags_dong',right:'m_dao_dong',beard:'beard_dong'},
 magwi:{hair:'hair_knot',hat:'m_helm_ma',top:'m_robe_ma',armor:'m_ar_ma',sash:'m_belt_ma',shoes:'m_boots_ma',back:'m_pelt_ma',right:'m_pyeon',beard:'beard_ma',brow:'brow_khan'},
 gwonyul:{hair:'hair_knot',hat:'k_helm_gwon',top:'k_robe_gwon',armor:'k_ar_gwon',sash:'k_sash_gwon',shoes:'boots',right:'k_long_gwon',beard:'beard_gwon'},
 jeongmunbu:{hair:'hair_knot',hat:'k_hat_jung',top:'k_robe_jung',armor:'k_vest_jung',sash:'k_sash_jung',shoes:'boots',right:'k_sword_jung',brow:'brow_a'},
 kcap:{hair:'j_hair_mage',hat:'j_helm_uma',top:'j_hita_uma',bottom:'j_bag_uma',armor:'j_ar_uma',shoes:'j_sune_uma',back:'j_jin_uma',right:'j_spear_uma',beard:'beard_black'}},
 COMMON=/^(boots$|straw|baji|hair|j_hair|beard|brow|m_belt$)/;
// ---------- 지니는 물건 ----------
Object.assign(R.goods,{
 ch_tassel:{n:'큰 칼의 붉은 수술',p:640,fx:{dmg:.06,crit:.03},say:'모든 피해 +6%, 급소 확률 +3%',old:'말 위에서 수레바퀴처럼 돌렸다는 칼에 달려 있었다. 색이 붉은 것은 물감 때문만은 아니다.'},
 ch_pact:{n:'부치지 않은 화친 편지',p:1250,fx:{dodge:.08,hp:.06},say:'저절로 피할 확률 +8%, 생명력 +6%',old:'마주 앉아 이야기하자고 적혀 있다. 뒷면에는 군사를 숨길 자리가 그려져 있다.'},
 ch_fuse:{n:'타다 만 화승',p:660,fx:{crit:.08},say:'급소 확률 +8%',old:'끝이 젖어 있다. 이것까지 탔다면 주운 사람도 없었을 것이다.'},
 ch_keg:{n:'그을린 화약통',p:1300,fx:{dmg:.13},say:'모든 피해 +13%',old:'성문 앞에서 큰불이 나던 날 뚜껑만 날아갔다. 안에는 아직 화약 냄새가 난다.'},
 ch_bit:{n:'얼어붙은 말 재갈',p:680,fx:{dodge:.05,ki:.25},say:'저절로 피할 확률 +5%, 기력이 차는 속도 +25%',old:'겨울 성 밑에서는 말이 사람보다 먼저 쓰러졌다.'},
 ch_ladle:{n:'얼음 박힌 물바가지',p:1350,fx:{regen:.01},say:'싸우는 중에도 생명력이 1초에 1%씩 차오름',old:'메운 우물가에 놓여 있었다. 성 안 사람들은 밤마다 여기까지 물을 뜨러 왔다.'},
 ch_order:{n:'땀에 번진 군령',p:780,fx:{hp:.07,dmg:.04},say:'생명력 +7%, 모든 피해 +4%',old:'물러서지 말라는 글자만 남고 나머지는 다 번졌다.'},
 ch_rock:{n:'행주의 돌',p:1500,fx:{dmg:.1,crit:.06},say:'모든 피해 +10%, 급소 확률 +6%',old:'손바닥만 한 산돌이다. 던지지 못한 것이 아니라 던질 필요가 없어진 돌이다.'},
 ch_roll:{n:'의병의 이름을 적은 두루마리',p:520,fx:{hp:.08},say:'생명력 +8%',old:'종과 토병과 선비의 이름이 한 줄로 적혀 있다. 줄이 그어진 이름이 절반이다.'},
 ch_clog:{n:'눈길 덧신',p:980,fx:{dodge:.1},say:'저절로 피할 확률 +10%',old:'칡으로 엮어 눈에 빠지지 않는다. 발자국도 얕게 남는다.'},
 ch_door:{n:'뜯어낸 문짝 조각',p:500,fx:{food:.3,hp:.03},say:'음식과 약으로 회복하는 양 +30%, 생명력 +3%',old:'땔나무가 떨어진 성에서는 문을 때고, 마루를 때고, 그다음에는 때지 못했다.'},
 ch_plea:{n:'구원병을 청한 쪽지',p:960,fx:{ki:.55},say:'기력이 차는 속도 +55%',old:'같은 말이 여덟 번 적혀 있다. 뒤로 갈수록 글자가 작다.'}});
// ---------- 장수 ----------
// arm: 무기의 [갈래, 나라]. m, range, wind 는 보통 공격
const body=(id,n,lv,side,x)=>{const f=R.foe(lv,2);return R.mob[id]={n,lv,hp:f.hp,atk:f.atk,xp:f.xp,coin:f.coin,tall:88,sp:88,sight:220,rad:10,man:1,late:300,boss:1,side,...x}};
const WHO={
 // 명사(明史)의 유정전: 쇠칼을 말 위에서 돌리는 것이 나는 듯해 "유대도"라 불렸다. 순천왜성의 고니시를 맡았다
 yujeong:{at:'sunwae',home:'순천왜성 서쪽 본진',lv:67,n:'유정',side:'al',arm:['glaive','mi'],foe:{range:52,wind:.55,m:'swing'},rare:'ch_tassel',epic:'ch_pact',
  boss:{gap:3.6,tricks:['wheel','parley','wheel','march'],adds:[[.7,['ushield','ugun']],[.35,['uspear','usword','uspear']]],
  open:'마주 앉아 이야기하자는 글은 받았느냐. 답이 없기에 칼을 들고 왔다.',half:'이 칼이 무거운 줄은 나도 안다. 내려놓을 자리가 없을 뿐이다.',out:'성은 내일도 저기 있을 것이다. 살아 있는 쪽이 다시 오면 된다.'}},
 // 1598년 사천에서 시마즈와 싸웠다. 성문을 치던 중 진 뒤에서 큰불이 나 무너졌다
 dongilwon:{at:'sawae',home:'사천왜성 남쪽 본진',lv:70,n:'동일원',side:'al',arm:['blade1','mi'],foe:{range:34,wind:.5,m:'swing',sp:84},rare:'ch_fuse',epic:'ch_keg',
  boss:{gap:3.8,tricks:['barrage','ram','barrage'],tricks2:null,adds:[[.7,['ugun2','ugun2']],[.35,['uspear2','ushield2','ugun2']]],late:['powder','ram','barrage'],
  open:'화포는 이미 문을 겨누고 있다. 비켜서지 않으면 문과 함께 부서질 뿐이다.',half:'화약에서 물러서라! ...그날 그 말을 한 걸음만 먼저 했어도.',out:'불을 끄고 다친 사람부터 옮겨라. 성은 그다음이다.'}},
 // 울산에서 가토를 에워쌌다. 달단 기병 이백을 이끌고 앞장섰고, 에워싼 한쪽을 일부러 열어 매복으로 잡자고 했다고 전한다
 magwi:{at:'ulwae',home:'울산왜성 남쪽 본진',lv:73,n:'마귀',side:'al',arm:['blunt1','mi'],mount:'steed',foe:{range:120,hit:44,rush:360,wind:.55,m:'swing',sp:120,rad:16,high:118},foot:{range:36,sp:90,rad:10},rare:'ch_bit',epic:'ch_ladle',
  boss:{gap:3.5,tricks:['pincer','oneside','pincer'],tricks2:['oneside','sweep','oneside'],adds:[[.7,['ushield3','ubow3']],[.35,['usword3','uspear3','ushield3']]],
  open:'우물은 다 메웠다. 목마른 성은 기다리면 열린다. 너는 기다리지 않아도 된다.',half:'말도 얼고 사람도 언다. 겨울이 누구 편인지는 아직 모른다.',out:'에워싼 것을 풀어라. 이 추위에 더 두면 우리가 먼저 묻힌다.'}},
 // 행주대첩 기록: 화차와 돌로 막았고, 무너지려 할 때 큰 칼을 빼 들고 앞에 나섰다
 gwonyul:{at:'haengju',home:'행주산성 장대',lv:84,n:'권율',side:'al',arm:['blade2','jo'],foe:{range:42,wind:.5,m:'swing',sp:92},rare:'ch_order',epic:'ch_rock',
  boss:{gap:3.4,tricks:['hwacha','cleave','boulder'],adds:[[.75,['gsword','gmonk']],[.35,['gsword','gbow','gmonk']]],
  open:'목책 둘을 넘어왔구나. 이 뒤는 강이다. 우리는 더 물러날 땅을 두지 않았다.',half:'화살이 다했으면 돌을 들어라. 돌이 다했으면 내 뒤에 서라.',out:'나는 쓰러져도 이 산은 쓰러지지 않는다. 보아라, 아무도 내려가지 않았다.'}},
 // 길주성을 에워싸고, 거짓으로 물러나 매복한 곳으로 끌어들여 이겼다
 jeongmunbu:{at:'gilju',home:'길주 벌 의병 진영',lv:49,n:'정문부',side:'al',arm:['blade1','jo'],foe:{range:36,wind:.5,m:'swing',sp:90},rare:'ch_roll',epic:'ch_clog',
  boss:{gap:3.7,tricks:['feign','ambush'],adds:[[.7,['espear@gilju','ebow@gilju']],[.35,['esol@gilju','ebow@gilju','espear@gilju']]],
  open:'나는 글을 읽던 사람이다. 이 사람들이 나를 앞에 세웠으니 비킬 수가 없다.',half:'눈이 깊다. 네가 디딘 곳마다 우리가 먼저 디뎠다.',out:'모두 숲으로 물러나라. 이름을 부를 테니 대답하라. ...대답하라.'}},
 // 가토 기요마사가 길주에 남긴 장수 여덟 가운데 한 사람(https://en.wikipedia.org/wiki/Battle_of_Bukgwan). 예전의 이름 없는 수비장
 kcap:{at:'gilju',home:'길주성',lv:49,n:'가토 우마노조',side:'jp',arm:['spear','jp'],foe:{range:36,wind:.5,m:'swing',sp:90},rare:'ch_door',epic:'ch_plea',
  boss:{gap:3.7,tricks:['sally','well'],adds:[[.7,['kspear@gilju','kgun@gilju']],[.35,['kkat@gilju','kgun@gilju','kspear@gilju']]],
  open:'주군은 북쪽으로 가며 이 성을 지키라 했다. 돌아온다는 날은 이미 지났다.',half:'땔나무를 하러 나간 사람이 백이고 돌아온 사람이 스물이다. 나는 그 스물 앞에 서 있다.',out:'문을 닫아라. 구원이 올 때까지다. ...올 때까지다.'}}};
Object.assign(WEAR,self.FRONT.WEAR);Object.assign(WHO,self.FRONT.WHO);   // 평양성과 벽제관의 네 사람
const real=k=>R.mob[k]?k:k.split('@')[0];
for(const[id,q]of Object.entries(WHO)){const wear=id==='kcap'?R.mob.kcap.wear:null,k=body(id,q.n,q.lv,q.side,{...q.foe,wear,...(q.mount?{mount:q.mount}:{})});if(q.foot)k.foot={...k,...q.foot,mount:undefined,rush:undefined,hit:undefined};
 for(const a of q.boss.adds)a[1]=a[1].map(real)}
// ---------- 큰 기술 ----------
// game.js 의 TRICK 에 더한다. G 는 game.js 가 넘겨주는 것들
const tricks=G=>{const{P,zone,yard,solid,face,clamp,rnd}=G,low=m=>m.hp/R.mob[m.kind].hp<.5,ray=(m,a,l,o)=>zone({x:m.x,y:m.y,X:m.x+Math.cos(a)*l,Y:m.y+Math.sin(a)*l*.8,from:m,...o});return{...self.FRONT.tricks(G),
 // 유정: 큰 칼이 수레바퀴처럼 돈다. 도는 쪽으로 따라 돌면 안 맞는다
 wheel(m){const n=low(m)?15:11,s=Math.random()<.5?1:-1,a0=Math.atan2(P.y-m.y,P.x-m.x)+s*1.1;for(let i=0;i<n;i++)ray(m,a0+s*i*.52,170,{w:17,wait:.05+i*.17,dur:.85,mul:1.1});return{t:.95+n*.17,cell:15}},
 // 유정: 이야기하자며 물러서고, 마주 앉을 자리를 숨은 군사가 덮친다
 parley(m){const[x0,y0,x1,y1]=yard(),x=P.x<(x0+x1)/2?x1-60:x0+60,y=(y0+y1)/2,cx=(P.x+x)/2,cy=(P.y+y)/2;for(let i=0;i<7;i++){const a=i/7*6.28;zone({x:i?cx+Math.cos(a)*82:cx,y:i?cy+Math.sin(a)*60:cy,r:40,wait:.9+i*.05,dur:.95,rain:1,mul:1.1,from:m})}zone({x:P.x,y:P.y,r:44,wait:2.1,dur:.85,rain:1,lead:1,from:m});return{t:1.9,run:[x,y],sp:170}},
 // 유정: 화살비가 유정에게서 이쪽으로 걸어온다. 두 줄 사이로 빠지면 된다
 march(m){const a=Math.atan2(P.y-m.y,P.x-m.x),nx=-Math.sin(a),ny=Math.cos(a);for(let i=1;i<7;i++)for(const s of i%2?[-1,1]:[0])zone({x:m.x+Math.cos(a)*i*62+nx*s*54,y:m.y+Math.sin(a)*i*50+ny*s*44,r:38,wait:.1+i*.2,dur:.9,rain:1,from:m});return{t:1.8,cell:18}},
 // 동일원: 화포 다섯 발이 자리를 바꾸어 떨어진다. 마지막 한 발은 선 자리를 쫓는다
 barrage(m){const[x0,y0,x1,y1]=yard(),n=low(m)?7:5;for(let i=0;i<n;i++){const l=i%2===0;zone({x:l?P.x:rnd(x0+40,x1-40),y:l?P.y:rnd(y0+10,y1),r:l?56:66,wait:.1+i*.34,dur:1.05,boom:1,lead:l&&i,mul:1.2,from:m})}return{t:.8+n*.34,cell:18}},
 // 동일원: 성문을 치던 화포를 곧장 쏜다. 넓은 가운데 줄이 지나간 뒤 양옆이 터진다
 ram(m){const a=Math.atan2(P.y-m.y,P.x-m.x),nx=-Math.sin(a),ny=Math.cos(a);ray(m,a,430,{w:30,dur:1.05,gun:1,mul:1.35});for(const s of[-1,1])zone({x:m.x+nx*s*62,y:m.y+ny*s*62,X:m.x+nx*s*62+Math.cos(a)*430,Y:m.y+ny*s*62+Math.sin(a)*345,w:20,wait:.85,dur:.9,gun:1,mul:1.1,from:m});return{t:2,cell:18}},
 // 동일원: 진 뒤의 화약이 차례로 터지며 번져 나온다. 멀리 있다가 터진 자리로 들어간다
 powder(m){for(const[n,r,q,w]of[[1,0,56,0],[7,92,40,.75],[11,176,42,1.5]])for(let i=0;i<n;i++){const a=i/n*6.28+r;zone({x:m.x+Math.cos(a)*r,y:m.y+Math.sin(a)*r*.72,r:q,wait:.1+w,dur:1,boom:1,mul:1.2,from:m})}return{t:2.9,cell:18}},
 // 마귀: 기병이 양 위쪽에서 비스듬히 내려와 엇갈리고, 이어서 아래에서 올라온다
 pincer(m){const l=300,run=(a,w)=>{const c=Math.cos(a),s=Math.sin(a)*.8,x=P.x-c*l,y=P.y-s*l;zone({x,y,X:P.x+c*l*.8,Y:P.y+s*l*.8,w:20,wait:w,dur:1.05,quiet:1,mul:1.15,from:m,then(){for(let q=0;q<3;q++){const u=x+c*l*.45*(q+1),v=y+s*l*.45*(q+1);G.FX.push({k:'dust',x:u,y:v,t:-q*.05,life:.6});if(!solid(u,v))G.STRAY.push({kind:'steed',x:u,y:v,vx:c,vy:s,an:a,sec:Math.round(a/.7854),ph:q*.3,go:1,run:1,left:.8,hx:0})}}})};run(.7,.05);run(2.44,.05);run(-1.571,.85);if(m.hp/R.mob[m.kind].hp<.75)run(low(m)?0:3.14,1.5);return{t:2.2,cell:15}},
 // 마귀: 에워싸되 한쪽을 열어 둔다. 열린 쪽으로 나가되, 나간 자리에 매복이 있으니 멈추지 말고 비켜야 한다
 oneside(m){const g=rnd(0,6.28),x=P.x,y=P.y,n=8;for(let i=1;i<n;i++){const a=g+i/n*6.28;zone({x:x+Math.cos(a)*98,y:y+Math.sin(a)*72,r:39,wait:.1,dur:1.35,mul:1.1,from:m})}zone({x,y,r:66,wait:.35,dur:1.35,rain:1,mul:1.2,from:m});zone({x:x+Math.cos(g)*150,y:y+Math.sin(g)*108,r:52,wait:1.25,dur:.95,rain:1,mul:1.2,from:m});return{t:2.3,cell:15}},
 // 권율: 화차가 부챗살로 쏟아진다. 첫 살과 살 사이가 다음에 덮이니 옆 칸으로 옮긴다
 hwacha(m){const a=Math.atan2(P.y-m.y,P.x-m.x),n=low(m)?3:2;for(let r=0;r<n;r++)for(let i=-4;i<=4;i++)ray(m,a+(i+r%2*.5)*.3,400,{w:8,wait:.05+r*.75,dur:1,gun:!i,mul:1.05});return{t:1.2+n*.72,cell:18}},
 // 권율: 큰 칼. 양옆을 먼저 베고 가운데를 내리친다
 cleave(m){const a=Math.atan2(P.y-m.y,P.x-m.x),nx=-Math.sin(a),ny=Math.cos(a),f=(s,w,W,d,q)=>zone({x:m.x+nx*s,y:m.y+ny*s,X:m.x+nx*s+Math.cos(a)*230,Y:m.y+ny*s+Math.sin(a)*190,w:W,wait:w,dur:d,mul:q,from:m});f(-44,.05,20,.85,1);f(44,.05,20,.85,1);f(0,.75,23,.8,1.4);if(low(m)){f(-44,1.45,20,.7,1.1);f(44,1.45,20,.7,1.1)}return{t:low(m)?2.3:1.7,cell:14}},
 // 권율: 산비탈에서 돌이 굴러 내린다. 줄마다 때가 다르다
 boulder(m){const[x0,y0,x1,y1]=yard(),c=5,h=(y1-y0+60)/3,k=rnd(0,5)|0;for(let i=0;i<c;i++)for(let r=0;r<4;r++)zone({x:clamp(P.x+(i-2)*104,x0-20,x1+20)+(r%2?10:-10),y:y1+20-r*h,r:42,wait:.1+(i*2+k)%c*.3+r*.2,dur:.95,rock:1,from:m});return{t:2.5,cell:18}},
 // 정문부: 거짓으로 물러난다. 쫓는 길 가운데에 숨은 군사가 있다
 feign(m){const[x0,y0,x1,y1]=yard(),x=P.x<(x0+x1)/2?x1-60:x0+60,y=rnd(y0+20,y1-20),a=Math.atan2(y-m.y,x-m.x),X=m.x,Y=m.y,L=Math.hypot(x-X,y-Y);return{t:1.5,run:[x,y],sp:210,end(){for(let i=0;i<4;i++){const q=(i+.6)/4*L,s=i%2?1:-1,u=X+Math.cos(a)*q,v=Y+Math.sin(a)*q;zone({x:u-Math.sin(a)*120*s,y:v+Math.cos(a)*96*s,X:u+Math.sin(a)*120*s,Y:v-Math.cos(a)*96*s,w:15,wait:i*.12,dur:.9,mul:1.1,from:m})}zone({x:P.x,y:P.y,r:44,wait:.35,dur:.85,rain:1,lead:1,from:m})}}},
 // 정문부: 눈밭 여기저기에서 매복이 일어난다. 바둑판처럼 번갈아 덮친다
 ambush(m){const x=P.x,y=P.y,n=low(m)?3:2;for(let r=0;r<n;r++)for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)if((i+j+r)%2===0)zone({x:x+i*76,y:y+j*58,r:36,wait:.1+r*.8,dur:1,rain:1,mul:1.05,from:m});return{t:1.3+n*.65,cell:18}},
 // 가토 우마노조: 성문을 열고 치고 나왔다가 같은 길로 돌아간다. 돌아가는 길은 더 넓다
 sally(m){const a=Math.atan2(P.y-m.y,P.x-m.x),l=Math.min(300,Math.hypot(P.x-m.x,P.y-m.y)+110),T={t:2.5,sp:460};let X=m.x,Y=m.y;const ox=X,oy=Y;for(let s=0;s<l;s+=6){const u=X+Math.cos(a)*6,v=Y+Math.sin(a)*6;if(solid(u,v))break;X=u;Y=v}zone({x:ox,y:oy,X,Y,w:15,dur:.85,quiet:1,mul:1.2,from:m,then(){T.run=[X,Y];zone({x:X,y:Y,X:ox,Y:oy,w:25,wait:.3,dur:.85,quiet:1,mul:1.2,from:m,then(){T.run=[ox,oy]}})}});return T},
 // 가토 우마노조: 우물 정자로 창을 세워 가두고 가운데를 찌른다. 네 줄이 지나간 자리로 나온다
 well(m){const x=P.x,y=P.y,l=170;for(const s of[-1,1]){zone({x:x+s*52,y:y-l*.8,X:x+s*52,Y:y+l*.8,w:13,wait:.05,dur:.95,from:m});zone({x:x-l,y:y+s*42,X:x+l,Y:y+s*42,w:12,wait:.05,dur:.95,from:m})}zone({x,y,r:44,wait:.8,dur:.8,mul:1.3,from:m});if(low(m))zone({x,y,r:40,wait:1.7,dur:.8,lead:1,mul:1.1,from:m});return{t:low(m)?2.5:1.9,cell:15}}}};
// ---------- 맵에 세우기 ----------
const spec={hat:[14,760],top:[3,180],bottom:[2,140],armor:[36,1250],shoes:[3,170],back:[0,360],sash:[1,130]};
const stand=J=>{const g=J.gear.items;for(const[id,q]of Object.entries(WHO)){const W=WEAR[id],ok=W&&Object.values(W).every(i=>g[i]),k=R.mob[id];if(!ok&&id!=='kcap')continue;
 const drop=[],set=[],f=.55+q.lv/84*.45;if(ok){k.wear=W;if(k.foot)k.foot.wear=W;const hand=W.right||W.left;
  for(const[s,i]of Object.entries(W)){if(COMMON.test(i))continue;if(i===hand){set.push(i);continue}if(!spec[s])continue;const[d,p]=spec[s];R.def[i]??=Math.round(d*f);R.price[i]??=Math.round(p*f/10)*10;set.push(i);drop.push([i,o[s]??o.shoes,'gear'])}
  if(!R.weapon[hand]){const[kind,na]=q.arm;ARMS.add(hand,{kind,lv:q.lv+10,nation:na});R.weapon[hand].need=0;R.price[hand]??=Math.round((500+q.lv*9)/10)*10}drop.push([hand,o.right,'arms']);
  if(id==='kcap'){k.m='thrust';k.range=54}}
 const{late,...B}=q.boss;R.boss[id]={home:q.home,first:W?.hat&&ok?W.hat:q.rare,set,...B,tricks2:late||B.tricks2,drop:[...drop,[q.rare,o.rare*(ok?1:2),'rare'],[q.epic,o.epic*(ok?1:2),'epic']]};
 const c=R.castle[q.at];if(q.side==='al'){c.al.boss=id;R.spawn[q.at].push([id,...c.al.at])}else if(id!=='kcap'){c.boss=id;R.spawn[q.at].push([id,...c.at])}}
 // 닫힌 목책 문: 옆 목책의 그림을 빌려 문 자리에 세운다
 const O=J.scenes.haengju.obj;for(const[y,x0]of[[OUT,RA],[IN,RB]]){const P=O.filter(q=>q[6]===y);for(let i=0;i<2;i++){const p=P[(i*2+1)%P.length];O.push([p[0],p[1],p[2],p[3],x0-64+i*64,p[5],y+.5])}}};
{const s=self.SIDES.sheets;self.SIDES.sheets=J=>{s(J);stand(J)}}
// ---------- 행주산성을 오르는 싸움 ----------
// 일본 캐릭터에게는 목책 문이 닫혀 있다. 네 번 찍어 열고, 두 겹을 지나면 장대 앞이다. 목책 앞에서는 성 위의 돌이 날아온다. 맵을 나가면 문은 다시 닫힌다
const KEY='haengju',GATE={[OUT]:4,[IN]:5},GX={[OUT]:RA,[IN]:RB},hp={},PLACE=[OUT,IN].map(y=>({id:'gate'+y,x:GX[y],y:y+40,use:'목책 문 찍기',gate:y,spot:1,siege:1}));
let A=null,at='',rock=2,told=0;const mine=()=>A&&A.key===KEY&&A.S&&self.SIDES.of(A.S)==='jp',shut=y=>!!mine()&&!(hp[y]<=0);
const tick=dt=>{if(at!==A.key){at=A.key;if(at===KEY){for(const y in GATE)hp[y]=GATE[y];A.clearNav(KEY);told=0;if(mine())A.say('목책 문이 두 겹으로 닫혀 있어요. 문에 다가가 찍어 여세요',1)}}
 if(!mine()||A.P.down)return;const y=A.P.y,w=shut(OUT)?OUT:shut(IN)?IN:0;if(!w||y<w||y>w+190||Math.abs(A.P.x-GX[w])>270)return;if((rock-=dt)>0)return;rock=2.1;
 const m=A.E.filter(m=>!m.dead&&R.mob[m.kind].side==='al'&&Math.hypot(m.x-A.P.x,m.y-A.P.y)<430)[0];if(!m)return;if(!told){told=1;A.say('목책 위에서 돌이 날아와요. 가까운 적을 쓰러뜨리면 멎어요',1)}
 A.zone({x:A.P.x,y:A.P.y,r:38,dur:1,rock:1,mul:.8,from:m});if(Math.random()<.5)A.zone({x:A.P.x+(Math.random()-.5)*190,y:A.P.y+20+Math.random()*50,r:42,wait:.25,dur:1,rock:1,mul:.8,from:m})};
const hack=t=>{A.work({dur:.85,cells:[13,14],end(){const y=t.gate;if(!shut(y))return;hp[y]--;A.shake(.18);for(const s of[-1,0,1])A.FX.push({k:'dust',x:GX[y]+s*26,y:y+6,t:0,life:.5});
 if(hp[y]>0){A.say(`목책 문이 갈라지고 있어요. ${GATE[y]-hp[y]}/${GATE[y]}`);return}
 A.clearNav(KEY);A.shake(.5);for(let x=GX[y]-60;x<GX[y]+70;x+=26)A.FX.push({k:'smoke',x,y:y-10,t:-Math.random()*.2,life:1.2,big:1});A.say(y===OUT?'바깥 목책이 열렸어요. 안쪽에 한 겹이 더 있어요':R.castle[KEY].al.boss?'안쪽 목책이 열렸어요. 장대 앞에 권율이 서 있어요':'안쪽 목책이 열렸어요. 이제 장대가 보여요',1)}})};
Object.assign(R.folk.find(f=>f.id==='hj_jroad'),{say:'진영을 나가면 강가 길이고, 그 위 언덕이 산성이다. 비탈이 둘이고 비탈 끝마다 목책 문이 하나씩인데 모두 닫혔다. 찍어서 열어야 한다. 돌이 날아오니 문 앞의 군사부터 치워라. 공력이 72는 되어야 올라간다. 돌아갈 사람은 남한강 길까지 데려다준다.'});
// 닫힌 문은 목책보다 조금 앞에서 막아 사람이 목책 그림에 묻히지 않게 한다
const bar=(x,y)=>Math.abs(x-RA)<62&&y>OUT-9&&y<OUT+14&&shut(OUT)||Math.abs(x-RB)<62&&y>IN-9&&y<IN+14&&shut(IN);
self.LORDS={WHO,WEAR,tricks,bar,init(a){A=a},tick,shut,hack,spots:()=>mine()?PLACE.filter(t=>shut(t.gate)):[]};
}
