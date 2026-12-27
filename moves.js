"use strict";
// 무기 쓰는 동작. 그림 칸(20~84)은 character-design 의 장비 묶음에 있고, 그 칸을 그리는 코드는 hunt/source/swing.py.
// seq: [칸, 이때까지(0~1)], hit: 닿는 때, path: 궤적이 지나는 칸들, from~to: 궤적이 그려지는 때, jab: 찌르는 칸
{
const M={
 // 한 손으로 쥐는 것
 chop:{seq:[[20,.1],[21,.35],[22,.41],[23,.58],[24,.86],[25,1]],hit:.43,path:[21,22,23,24]},
 heavy:{seq:[[20,.13],[21,.43],[22,.48],[23,.62],[24,1]],hit:.5,path:[21,22,23,24]},
 rise:{seq:[[26,.35],[27,.41],[28,.62],[29,1]],hit:.43,path:[26,27,28,29]},
 side:{seq:[[48,.38],[49,.45],[50,.64],[51,1]],hit:.47,path:[48,49,50,51]},
 stab:{seq:[[30,.35],[31,.74],[25,1]],hit:.39,jab:31},
 stab2:{seq:[[44,.35],[45,.78],[25,1]],hit:.39,jab:45},
 twice:{seq:[[30,.2],[31,.46],[44,.6],[45,.88],[25,1]],hit:.63,jab:45,jab0:[31,.22]},
 cut:{seq:[[46,.34],[47,.8],[30,1]],hit:.38,path:[46,47]},
 // 두 손으로 쥐는 창
 lance:{seq:[[37,.36],[38,.7],[39,1]],hit:.4,jab:38},
 sweep:{seq:[[40,.34],[41,.41],[42,.62],[43,1]],hit:.43,path:[40,41,42,43]},
 smash:{seq:[[32,.12],[33,.38],[34,.44],[35,.6],[36,1]],hit:.46,path:[33,34,35,36]},
 // 두 손으로 쥐는 검, 도, 둔기
 chop2:{seq:[[65,.12],[66,.4],[67,.46],[68,.62],[69,.86],[70,1]],hit:.48,path:[66,67,68,69]},
 side2:{seq:[[71,.4],[72,.47],[73,.66],[74,1]],hit:.49,path:[71,72,73,74]},
 stab3:{seq:[[75,.36],[76,.76],[70,1]],hit:.4,jab:76},
 slam:{seq:[[65,.14],[66,.48],[67,.54],[68,.59],[77,.88],[70,1]],hit:.57,path:[66,67,68,77]},
 // 쌍단검
 cross:{seq:[[78,.32],[79,.5],[80,.84],[78,1]],hit:.37,path:[78,79,80],off:1},
 twin:{seq:[[78,.18],[81,.44],[82,.8],[78,1]],hit:.5,jab:82,off:1,jab0:[81,.2]},
 plunge:{seq:[[83,.38],[84,.8],[78,1]],hit:.42,path:[83,84],off:1},
 // 베는 창: 되돌려 후리기
 reap:{seq:[[43,.36],[42,.44],[41,.52],[40,1]],hit:.46,path:[43,42,41,40]},
 // 맨손
 right:{seq:[[52,.28],[53,.74],[52,1]],hit:.33,fist:53},left:{seq:[[52,.28],[54,.74],[52,1]],hit:.33,fist:54},upper:{seq:[[55,.36],[56,.8],[52,1]],hit:.4,fist:56},kick:{seq:[[57,.36],[58,.76],[57,1]],hit:.4,fist:58},
 // 쏘는 것
 bow:{seq:[[18,.62],[19,1]],hit:.62},kneel:{seq:[[59,.62],[60,1]],hit:.62},gun:{seq:[[18,.34],[19,1]],hit:.34},gkneel:{seq:[[61,.34],[62,1]],hit:.34},butt:{seq:[[63,.42],[64,.76],[63,1]],hit:.46,fist:64}};
for(const m of Object.values(M))m.from=m.path||m.jab||m.fist?m.hit-.07:m.hit;
const BY={sword:['chop','rise','stab'],blade:['heavy','rise','side'],dagger:['twice','cut','stab2'],blunt:['heavy','side'],spear:['lance','sweep','smash'],fist:['right','left','kick','right','upper'],bow:['bow','bow','kneel'],gun:['gun','gkneel']};
Object.assign(BY,{sword2:['chop2','side2','stab3'],blade2:['chop2','side2'],blunt2:['slam','side2'],dagger2:['cross','twin','plunge'],glaive:['smash','sweep','reap']});
let T0=85,TC=[],TN={};
// 한 손 동작과 칸을 두 손 무기, 쌍단검의 것으로 바꾼다(스킬이 쓴다)
const TWO={20:65,21:66,22:67,23:68,24:69,25:70,26:71,27:72,28:73,29:74,30:75,31:76,48:71,49:72,50:73,51:74},DUAL={20:83,21:83,22:84,23:84,24:84,25:78,30:78,31:81,44:78,45:82,46:78,47:79},big=k=>k==='sword2'||k==='blade2'||k==='blunt2',N2={chop:'chop2',heavy:'chop2',rise:'side2',side:'side2',stab:'stab3'},ND={stab:'twin',stab2:'twin',cut:'cross',twice:'twin'};
self.MOVES={of:M,by:BY,
 // 대각선으로 기울인 칸(gear.json 의 swing.tilt: 첫 칸과 원래 칸들). o.d 옆모습이고 o.tl 이 1 이면 아래, -1 이면 위
 tilts(q){[T0,TC]=q;TN={};TC.forEach((c,i)=>TN[c]=i)},tilt:(c,o)=>o.tl&&(o.d==='r'||o.d==='l')&&TN[c]!==undefined?T0+TN[c]+(o.tl<0?TC.length:0):c,
 hold:(k,c)=>(big(k)?TWO[c]:k==='dagger2'?DUAL[c]:0)||c,swap:(k,n)=>(big(k)?N2[n]:k==='dagger2'?ND[n]:0)||n,
 cell(n,p){for(const[c,e]of M[n].seq)if(p<e)return c;return M[n].seq.at(-1)[0]},
 // 몸이 앞뒤로 움직이는 만큼(도트): 살짝 물러났다가 내딛고 돌아온다
 lunge(n,p){const m=M[n];if(m.from===m.hit)return 0;if(p<m.from)return-3*Math.min(1,p/m.from*1.6);const u=(p-m.from)/(1-m.from);return u<.12?-3+12*u/.12:u<.5?9:9*(1-(u-.5)/.5)}};
}
