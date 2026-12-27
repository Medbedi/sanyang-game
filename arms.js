"use strict";
// 무기의 갈래마다 다른 점. 숫자를 고치려면 KIND 만 고친다. 무기 한 자루의 atk 는 "검 한 번"을 기준으로 적고, 여기 p 가 갈래마다의 한 방 세기를 곱한다.
// p 한 방, t 한 번 휘두르는 시간(초), r 닿는 거리, two 두 손(방패를 못 든다), crit 급소 확률 더하기, miss 맞힐 확률 더하기, armor 갑옷 입은 적에게 곱하는 값
// cleave [함께 맞는 수, 세기], quake [둘레 거리, 세기], stun 비틀거리게 할 확률, parry 막아낼 확률, open 휘두르는 동안 맞으면 곱하는 값, sp 스킬 세기
{
const R=RULES,KIND={
 sword1:{ab:'sword',n:'한손검',p:1,t:.56,r:34,parry:.1,good:'가끔 막아 내고, 막은 다음 한 방은 반드시 급소',bad:'두드러진 약점은 없음'},
 sword2:{ab:'sword',n:'양손검',two:1,p:1.4,t:.75,r:42,parry:.08,armor:1.2,good:'길고, 갑옷 입은 적에게 강함',bad:'방패를 못 듦'},
 blade1:{ab:'blade',n:'한손도',p:1.15,t:.68,r:34,cleave:[2,.6],open:1.15,good:'한 번에 셋까지 벰',bad:'휘두르는 동안 맞으면 더 아픔'},
 blade2:{ab:'blade',n:'양손도',two:1,p:1.75,t:.95,r:44,cleave:[4,.65],open:1.3,good:'한 번에 다섯까지 벰',bad:'느리고, 휘두르는 동안 맞으면 훨씬 아픔'},
 dagger1:{ab:'dagger',n:'단검',p:.44,t:.36,r:26,crit:.1,back:2,armor:.85,good:'아주 빠르고 급소를 잘 찌름. 등 뒤에서는 두 배',bad:'짧고, 갑옷에 약함'},
 dagger2:{ab:'dagger',n:'쌍단검',two:1,p:.51,t:.38,r:26,crit:.12,back:2,armor:.8,open:1.15,good:'가장 빠르게 몰아침. 등 뒤에서는 두 배',bad:'방패를 못 들고, 갑옷에 아주 약함'},
 blunt1:{ab:'blunt',n:'한손 둔기',p:1.42,t:.8,r:31,armor:1.25,stun:.12,miss:-.06,good:'갑옷에 강하고 가끔 비틀거리게 함',bad:'느리고 잘 빗나감'},
 blunt2:{ab:'blunt',n:'양손 둔기',two:1,p:2.05,t:1.2,r:38,armor:1.3,stun:.2,miss:-.08,quake:[36,.45],open:1.25,good:'땅을 울려 둘레까지 때리고 자주 비틀거리게 함',bad:'가장 느리고 잘 빗나감'},
 spear:{ab:'spear',n:'찌르는 창',two:1,p:1.2,t:.66,r:52,rush:1.5,near:[12,.8],good:'길고, 달려들거나 말 탄 적에게 1.5배',bad:'바짝 붙은 적에게 약함'},
 glaive:{ab:'spear',n:'베는 창',two:1,p:1.52,t:.92,r:48,cleave:[3,.6],near:[12,.8],open:1.15,good:'크게 휘둘러 넷까지 함께 벰',bad:'찌르는 창보다 짧고 느림'},
 bow:{ab:'bow',n:'활',two:1,p:.65,t:.66,r:160,walk:.5,near:[40,.7],good:'멀리서 걸으며 쏘고, 불, 독, 그물 화살을 골라 씀',bad:'붙은 적에게 약함'},
 gun:{ab:'gun',n:'조총',two:1,gun:1,p:3.6,t:2.1,r:185,armor:1.25,pierce:2,wet:.15,open:1.2,sp:1.2,good:'한 방이 가장 세고 둘까지 꿰뚫음. 갑옷에 강함',bad:'장전이 길고 비가 오면 가끔 불발'},
 fist:{ab:'fist',n:'맨손',p:.52,t:.32,r:24,rage:[10,.05],good:'가장 빠르고, 이어 때릴수록 세지며 기력이 빨리 참',bad:'짧고 약하며, 맞으면 처음부터 다시'}};
const BASE={sword:'sword1',blade:'blade1',dagger:'dagger1',blunt:'blunt1',spear:'spear',bow:'bow',gun:'gun',fist:'fist'};
// 등급: 부서진 -2 에서 이름난 +3 까지. 나라마다 잘 만드는 갈래는 조금 더 세다
const GRADE={'-2':['부서진',.82],'-1':['낡은',.92],0:['',1],1:['좋은',1.08],2:['특출난',1.17],3:['이름난',1.28]};
const NATION={jo:['bow','blunt1','blunt2'],mi:['sword1','sword2','spear','glaive'],jp:['blade1','blade2','gun']};
const land=i=>/^j_/.test(i)?'jp':/^m_/.test(i)?'mi':/^n_/.test(i)?'':'jo';
// 어빌리티 단계(1, 10, 20 … 90)에 맞는 세기
const power=lv=>9+.25*lv;
// 갈래의 숫자를 무기에 채운다. lv 가 있으면 그 단계의 어빌리티가 있어야 쥘 수 있다
function fill(i,w){const k=KIND[w.kind],na=w.nation??land(i);w.own??={t:w.t,r:w.r};Object.assign(w,{...k,n:undefined,m:k.ab==='bow'||k.gun?'shoot':'swing'});delete w.n;
 if(k.r>=80)w.r=w.own.r??k.r;w.atk=+(w.atk*((NATION[na]||[]).includes(w.kind)?1.06:1)).toFixed(1);return w}
const add=(i,q)=>R.weapon[i]=fill(i,{kind:q.kind,need:q.lv>1?q.lv:0,nation:q.nation,fx:q.fx,atk:power(q.lv)});
// 갈래가 생기기 전에 있던 무기: 예전 세기를 검 기준으로 고친다
const OLD={dagger:1.4,blunt:.8,gun:.5,fist:2};
for(const i in R.weapon){const w=R.weapon[i];if(w.kind)continue;w.kind=w.ab==='blade'&&w.two?'blade2':BASE[w.ab];w.atk*=OLD[w.ab]||1;fill(i,w)}
const armored=k=>!!(k.wear&&(k.wear.armor||/helm/.test(k.wear.hat||'')));
// 화살: Q 로 바꾼다. at 은 활 어빌리티, ki 는 한 대에 드는 기력
const ARROW=[{n:'보통 화살',at:0,ki:0,say:''},{n:'불화살',at:10,ki:3,c:'#ff9038',burn:[3,.5],say:'3초 동안 타며 피해를 준다'},{n:'독화살',at:25,ki:3,c:'#8cc84c',burn:[5,.35],slow:5,say:'5초 동안 느려지고 조금씩 피해를 준다'},{n:'그물 화살',at:45,ki:6,c:'#d8d0b8',net:1.6,again:6,say:'1.6초 동안 발을 묶는다. 같은 적에게는 6초에 한 번'}];
self.ARMS={KIND,GRADE,NATION,ARROW,power,add,fill,armored,
 say:i=>{const w=R.weapon[i],k=KIND[w?.kind];return k?`${k.n}${k.two&&w.ab!=='bow'&&w.ab!=='gun'&&w.ab!=='spear'?' (두 손)':''}\n좋은 점: ${k.good}\n나쁜 점: ${k.bad}`:''},
 kind:i=>KIND[R.weapon[i]?.kind]?.n||'',
 // 때릴 때 곱하는 값. s: {d 거리, back 등 뒤인지, rush 달려드는 중이거나 말을 탔는지, rad, rage 이어 때린 수, skill}
 mul(w,k,s){let v=s.skill?w.sp||1:w.p;if(w.armor&&armored(k))v*=w.armor;if(s.skill)return v;if(w.back&&s.back)v*=w.back;if(w.rush&&s.rush)v*=w.rush;else if(w.near&&s.d<w.near[0]+(w.r<80?s.rad:0))v*=w.near[1];if(w.rage)v*=1+Math.min(w.rage[0],s.rage)*w.rage[1];return v}};
}
