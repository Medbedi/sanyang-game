"use strict";
// 돌격 북(동민, 2026-12-27). 돌격이 있는 전쟁터(charge.js 의 MAP)에서 Z 나 단추로 북을 치면 우리 편이 상대 진영으로 돌격한다. charge.js 다음에 읽는다.
// 끄기: charge.js 의 ON.drum 을 0 으로 한다. 아예 없애려면 이 파일과 index.html 의 한 줄, pc.css 의 "돌격 북" 묶음을 지운다. 다른 파일은 이 파일을 부르지 않는다.
if(self.CHARGE?.ON.drum){
const C=CHARGE,T={cool:100,war:60};   // 돌격이 끝난 뒤 다시 칠 수 있기까지. war 는 깃발 싸움에서
let left=0,box=null,put=null,war=null;
const A=()=>C.A,can=()=>WAR.on?WAR.on.t>=0:!!C.MAP[A().key]?.way[SIDES.of(A().S)]&&!WAR.state;
function beat(){const a=A();if(!a?.S||!can()||a.open()||a.P.down)return;
 const now=C.mineOn();if(now){a.say(now.done||now.phase==='back'?'군사들이 제자리로 돌아가는 중이에요':'이미 돌격이 벌어지고 있어요',1);return}
 if(left>0){a.say(`군사들이 숨을 고르고 있어요. ${Math.ceil(left)}초 뒤에 다시 칠 수 있어요`,1);return}
 const p={x:a.P.x+26,y:a.P.y+2};if(WAR.on?C.war(WAR.on.me,p):C.begin(SIDES.of(a.S),p)){put={...p,key:a.key};left=WAR.on?T.war:T.cool;a.shake(.12)}}
function tick(dt){if(war!==WAR.on){war=WAR.on;left=0}if(!C.mineOn()&&left>0)left-=dt;if(put&&(!C.beating()||put.key!==A().key))put=null;hud()}
// 북 그림: 받침 위에 옆으로 누인 붉은 북
const art=(()=>{const c=document.createElement('canvas');c.width=34;c.height=40;const g=c.getContext('2d'),r=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)},K='#17110e';
 r(5,26,3,13,K);r(26,26,3,13,K);r(6,26,1,12,'#6a4a2c');r(27,26,1,12,'#6a4a2c');r(3,37,8,3,K);r(23,37,8,3,K);r(4,38,6,1,'#7c5834');r(24,38,6,1,'#7c5834');
 for(let y=-13;y<=13;y++){const w=Math.round(Math.sqrt(169-y*y)*1.12);if(w<1)continue;r(17-w-1,16+y,w*2+2,1,K)}
 for(let y=-12;y<=12;y++){const w=Math.round(Math.sqrt(144-y*y)*1.12);if(w<1)continue;r(17-w,16+y,w*2,1,y<-5?'#8c3a2a':y<5?'#74291f':'#541c18')}
 for(let y=-9;y<=9;y++){const w=Math.round(Math.sqrt(81-y*y)*1.08);if(w<1)continue;r(17-w,16+y,w*2,1,y<-3?'#d0b88a':y<4?'#bda274':'#9c8258')}
 r(14,13,6,6,'#8c3a2a');r(14,16,3,3,'#34506c');r(17,13,3,3,'#34506c');for(const[x,y]of[[17,5],[8,9],[26,9],[6,16],[28,16],[8,23],[26,23],[17,27]])r(x,y,1,1,'#d8b060');return c})();
function over(g,cx,cy,t){if(!put)return;const k=Math.abs(Math.sin(t*4.8)),x=Math.round(put.x-cx-17),y=Math.round(put.y-cy-38);g.drawImage(art,x,y+(k>.9?1:0));
 const s=Math.round((1-k)*9);g.fillStyle='#17110e';for(let i=0;i<12;i++)g.fillRect(x-5+i,y+2-s+(i*(5+s)/11|0),3,3);g.fillStyle='#b09060';for(let i=0;i<12;i++)g.fillRect(x-4+i,y+3-s+(i*(5+s)/11|0),1,1);g.fillStyle='#a83e2c';g.fillRect(x+6,y+7,4,3)}
function hud(){if(!box){box=document.createElement('button');box.id='drum';box.hidden=true;box.innerHTML='<b></b><small></small>';box.onclick=()=>{beat();document.querySelector('#play').focus({preventScroll:true})};document.body.append(box);}
 box.classList.toggle('w',!!WAR.on);box.hidden=!can()||!!C.mineOn();if(box.hidden)return;const s=left>0?Math.ceil(left)+'':'';if(box._s===s&&box._k===A().key)return;box._s=s;box._k=A().key;box.classList.toggle('no',left>0);
 box.children[0].textContent='돌격 북 (Z)';box.children[1].textContent=s?`${s}초 뒤에 다시 칠 수 있어요`:'치면 우리 편이 돌격해요'}
addEventListener('keydown',e=>{if(e.code==='KeyZ'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest?.('input,textarea')&&!document.querySelector('#carry'))beat()});
// 설정 창의 글쇠 안내에 한 줄
addEventListener('load',()=>{const K=document.querySelector('.keys');if(!K)return;const k=document.createElement('kbd'),t=document.createElement('span');k.textContent='Z';t.textContent='전쟁터에서 돌격 북 치기';K.append(k,t)});
C.more={tick,over};self.DRUM={T,beat,get left(){return left},set left(v){left=v}};
}
