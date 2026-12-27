"use strict";
// 배경음악과 효과음. carry.js 다음, 맨 끝에 읽는다. 게임 쪽 값은 __t 로 읽고, game.js 는 self.SND?.… 로만 부르므로 이 파일을 빼도 게임은 그대로 돈다.
// 곡이나 소리를 바꾸려면 같은 이름의 mp3 만 갈아 끼운다(곡은 LEN 의 길이도). 만드는 법: rpg/sound/README.md
{const t=self.__t,R=RULES,KEY='sanyang-snd',PAD=.1,
// 곡의 길이(초). 파일은 앞뒤로 0.2초씩 더 길다
LEN={title:87.36,field:82.08,town:83.16,war:80.64,warmi:72.16,warjp:64,hunt:62.208,ming:71.264,japan:76,rain:16,night:16,wind:16},
// 어디서 어떤 곡이 나오는가. 여기 없는 곳은 조선 들판(field)이고, 전쟁터(R.castle)는 저절로 war. 전쟁터의 곡은 인물의 나라를 따른다(WARS, 없으면 조선의 war)
AT={town:'town hanyang jwasu pyongyang uiju janchi tut_jo hoeryong neung neungsil',ming:'yoyang sanhae bukgyeong yodeul yoha yeongwon nanha mangru bonghwang cheonsan tut_mi',japan:'tsushima nagoya osaka kyoto juraku yodo tsusan busan yongsan tut_jp',war:'dalcheon saejae tangeum bukcheon hamheung haejeong gilju haengju byeokje pyjeon sunwae sawae ulwae'},
WINDY='cheollyeong gilju mangru yeongwon hoeryong feala burak'.split(' '),WARS={mi:'warmi',jp:'warjp'},WHERE={};for(const k in AT)for(const p of AT[k].split(' '))WHERE[p]=k;
// 갑옷의 재질. 여기 없는 갑옷은 쇠 비늘(plate), 갑옷이 없으면 맨옷(cloth)
const STUFF={leather:'ar_paper b_fur n_ar_hide k_vest_jung k_3_vest m_a3_arm m_a2_arm n_ar_khan',chain:'ar_mail m_ar_mail m_ar_ma'},MADE={};for(const k in STUFF)for(const i of STUFF[k].split(' '))MADE[i]=k;
const V=Object.assign({m:55,s:70},(()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{}})()),keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(V))}catch{}},loud=v=>(v/100)**1.6;
let ac=null,mg,sg,cur=null,clock=0,seen=null,calm=99,heat=0,walk=0,foot=0,turn=0,wins=0;const buf={},pos={},used=[],last={},heard=[],amb={},met=new WeakSet();
function vols(){if(!ac)return;mg.gain.setTargetAtTime(loud(V.m)*1.5,ac.currentTime,.05);sg.gain.setTargetAtTime(loud(V.s)*1.2,ac.currentTime,.05)}
// 브라우저는 사람이 무언가 누른 뒤에만 소리를 허락한다
function boot(){if(!ac){const A=self.AudioContext||self.webkitAudioContext;if(!A)return;ac=new A();mg=ac.createGain();sg=ac.createGain();const c=ac.createDynamicsCompressor();c.threshold.value=-8;c.ratio.value=6;mg.gain.value=sg.gain.value=0;mg.connect(c);sg.connect(c);c.connect(ac.destination);vols();for(const n of['swing','step','open','guard','clash','hit-cloth-a','hit-cloth-b','hit-hide-a','hit-hide-b','fall'])load('s-'+n)}if(ac.state!=='running'&&!document.hidden)ac.resume().catch(()=>{})}
for(const n of['pointerdown','keydown'])addEventListener(n,e=>{if(e.isTrusted!==false)boot()},true);
document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend():ac.resume().catch(()=>{})});
function load(n){return buf[n]??=fetch(n+'.mp3').then(r=>{if(!r.ok)throw Error(n);return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).catch(()=>{setTimeout(()=>delete buf[n],8000);return null})}
// 되풀이하는 소리
function loop(b,n,out,off,fade,g=1){const s=ac.createBufferSource(),v=ac.createGain(),now=ac.currentTime;s.buffer=b;s.loop=true;s.loopStart=PAD;s.loopEnd=PAD+LEN[n];v.gain.setValueAtTime(0,now);v.gain.linearRampToValueAtTime(g,now+fade);s.connect(v).connect(out);s.start(0,PAD+off);return{s,v,n,t0:now-off}}
function end(o,f){if(!o?.s)return;const now=ac.currentTime;o.v.gain.cancelScheduledValues(now);o.v.gain.setTargetAtTime(0,now,f/3);o.s.stop(now+f*2)}
// 곡 바꾸기. 저마다 멈춘 자리에서 이어진다. 풀어 놓은 곡은 셋까지만 들고 있는다
function music(n){if(cur?.n===n)return;const o=cur;if(o?.s)pos[o.n]=(ac.currentTime-o.t0)%LEN[o.n];const me=cur={n};end(o,2.4);if(!n)return;load('m-'+n).then(b=>{if(cur!==me)return;if(!b){cur=null;return}cur=loop(b,n,mg,pos[n]||0,o?.s?2:.8);const i=used.indexOf(n);if(i>=0)used.splice(i,1);used.push(n);while(used.length>3)delete buf['m-'+used.shift()]})}
function around(n,g){const o=amb[n];if(g>0&&!o){const me=amb[n]={};load('a-'+n).then(b=>{if(amb[n]!==me)return;if(b)amb[n]=loop(b,n,sg,0,2.5,g);else setTimeout(()=>{if(amb[n]===me)delete amb[n]},9000)})}else if(!(g>0)&&o){end(o,2.5);delete amb[n]}}
// 한 번 나는 소리. at 은 소리가 난 자리(멀수록 작고, 옆이면 그쪽에서), gap 은 같은 소리를 다시 낼 수 있을 때까지의 틈
function play(n,{g=1,at=null,gap=.05,rate=1,cut=null,key=n}={}){if(!ac||ac.state!=='running'||V.s<=0)return;const now=ac.currentTime;if(now-(last[key]??-9)<gap)return;let pan=0;if(at&&at!==t.P){const dx=at.x-t.P.x,d=Math.hypot(dx,at.y-t.P.y);g*=Math.max(0,1-d/540)**1.4;pan=Math.max(-.7,Math.min(.7,dx/420))}if(g<.02)return;last[key]=now;heard.push(n);if(heard.length>60)heard.shift();
 load('s-'+n).then(b=>{if(!b||ac.currentTime-now>.35)return;const s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;s.playbackRate.value=rate*(.96+Math.random()*.08);v.gain.value=g;let o=s.connect(v);if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;o=o.connect(p)}o.connect(sg);cut?s.start(0,cut[0],cut[1]):s.start()})}
const made=wear=>{const a=wear?.armor;return a?MADE[self.ARMORY?.base?.(a)||a]||'plate':'cloth'},ab=()=>turn++%2?'b':'a',
 // 맞는 쪽이 입은 것(짐승은 털가죽)과 때린 무기에 따라
 stuff=k=>k.man?made(k.wear):'hide',body=(m,s,g,far)=>play(`hit-${s}-${ab()}`,{g,at:m,gap:.045,key:'hit'+(m===t.P?'me':'')+(far||'')}),
 foes=m=>R.mob[m.kind].side!==SIDES.of(t.S)||!R.mob[m.kind].side;
// 게임이 부르는 것. 소리 때문에 게임이 멈추면 안 되므로 모두 감싼다
const safe=f=>(...a)=>{try{f(...a)}catch(e){if(!safe.n){safe.n=1;console.warn('소리',e)}}};
self.SND={
 swing:safe(()=>play('swing',{g:.55,gap:.09})),
 struck:safe((m,w,c)=>{const k=R.mob[m.kind],s=stuff(k);if(w.ab==='blunt'||w.ab==='fist'||w.m==='shoot'){body(m,'blunt',w.m==='shoot'?.4:.8);if(s==='plate'||s==='chain')body(m,s,.3,1)}else body(m,s,c?1:.85)}),
 hurt:safe((m,far,how)=>{if(how==='guard')play('guard',{g:.9});else if(how==='clash')play('clash',{g:.9});else{const s=made(t.S.eq);if(R.mob[m.kind].man&&!far)body(t.P,s,.95);else{body(t.P,'blunt',.6);if(s!=='cloth')body(t.P,s,.4,1)}}}),
 shot:safe((from,o)=>o.gun?play('gun',{g:o.me?.9:.75,at:o.me?null:from,gap:.07}):play('bow',{g:o.me?.8:.5,at:o.me?null:from,gap:.12})),
 skill:safe(()=>play('skill',{g:.85})),
 fall:safe(m=>play('fall',{g:m.me>0?.8:.4,at:m,gap:.12})),
 // 둘레에서 병사끼리 싸우는 소리
 fray:safe(m=>{const k=R.mob[m.kind];if(Math.random()<.5)play('clash',{g:.3,at:m,gap:.3,key:'fray'});else play(`hit-${stuff(k)}-${ab()}`,{g:.4,at:m,gap:.3,key:'fray'})}),
 get now(){return{music:cur?.n,amb:Object.keys(amb),state:ac?.state,heard,V}},play};
// 지금 어울리는 곡: 사냥터에서 싸움이 붙으면 사냥 곡으로, 싸움이 그치고 한참 지나면 돌아온다
function pickTune(){if(!t.S)return'title';const k=t.key;if(R.castle?.[k]||WHERE[k]==='war')return WARS[t.S.nation]||'war';if(heat>1.2&&!TOWNS.town[k])calm=0;if(calm<16&&!TOWNS.town[k])return'hunt';return WHERE[k]||(t.M?.dark?'town':'field')}
function tick(dt){if(!ac||ac.state!=='running')return;const S=t.S,P=t.P;clock+=dt;
 if(S&&t.M){
  let hot=false;for(const m of t.E){if(m.dead)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d>360||!foes(m))continue;if(m.mad>0&&(m.hot>0||m.st!=='idle'||m.me>0)&&!R.mob[m.kind].flee)hot=true;if(d<250&&R.mob[m.kind].boss&&!met.has(m)){met.add(m);play('boss',{g:.9,gap:4})}}
  heat=hot?heat+dt:Math.max(0,heat-dt);calm=hot&&calm<16?0:calm+dt;
  // 발소리: 걸은 거리만큼
  const now={slot:t.slot,key:t.key,x:P.x,y:P.y,coin:S.coin,lv:S.lv},b=seen;if(b&&b.slot===now.slot){const d=Math.hypot(now.x-b.x,now.y-b.y);if(b.key===now.key&&d<30){walk+=d;if(walk>(t.runOn?34:25)){walk=0;foot=(foot+1)%4;play('step',{g:.34,gap:.12,cut:[foot*.34,.32]})}}if(now.coin!==b.coin&&!P.down)play('coin',{g:.6,gap:.25});if(now.lv>b.lv)play('level',{g:.95,gap:1})}seen=now;
  const w=(t.open?1:0)+Object.values(self.PC?.WIN||{}).filter(o=>!o.w.hidden).length;if(w>wins)play('open',{g:.6,gap:.1});wins=w;
  const out=!!SKY.area[t.key]&&!t.M.dark,A=t.AIR,war=pickTune().startsWith('war');around('rain',out&&/rain|storm/.test(A.k)?.75:0);around('night',out&&!war&&/clear|cloud|fog/.test(A.k)&&SKY.name(S.day%1)==='밤'?.5:0);around('wind',out&&(A.k==='snow'||WINDY.includes(t.key))&&A.k!=='rain'?.5:0)
 }else{seen=null;wins=0;for(const n of['rain','night','wind'])around(n,0)}
 music(V.m>0?pickTune():null)}
let before=performance.now();setInterval(()=>{const n=performance.now(),dt=Math.min(.5,(n-before)/1000);before=n;safe(tick)(dt)},90);
// 설정 창의 음악과 효과음 크기
{const B=self.PC?.WIN.set?.b,mk=self.PC?.mk;if(B){const box=mk('div');box.id='snd';for(const[k,n]of[['m','음악'],['s','효과음']]){const d=mk('label','k'),i=mk('input'),o=mk('b');i.type='range';i.min=0;i.max=100;i.step=5;i.value=V[k];i.setAttribute('aria-label',n+' 크기');const show=()=>{o.textContent=V[k]>0?V[k]:'끔'};show();i.oninput=()=>{V[k]=+i.value;show();boot();vols();keep()};i.onchange=()=>{if(k==='s')play('coin',{g:.6});i.blur();document.querySelector('#play').focus({preventScroll:true})};d.append(mk('span','',n),i,o);box.append(d)}
 const keys=B.querySelector('.keys');keys?B.insertBefore(box,keys):B.prepend(box);
 const p=mk('p','src');p.append('국악기 소리: ');const a=mk('a','','국립국악원 국악기 디지털 음원');a.href='https://www.gugak.go.kr';a.target='_blank';a.rel='noopener';p.append(a,' (공공누리 제1유형, 출처표시). 그 밖의 악기: Versilian VCSL, VSCO 2 (CC0), aliexpress-erhu, MuseScore_General SoundFont (MIT, S. Christian Collins 외), Freesound 의 davidworksonline, Northern_Monkey (CC0).');const x=mk('details','src');x.append(mk('summary','','소리 출처'),p);B.append(x)}}
}
