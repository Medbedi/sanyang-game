// 하루의 흐름과 날씨. 숫자만 고치면 게임이 따라온다
const SKY={
 day:1440,          // 게임 속 하루가 몇 초인지 (24분)
 morning:.3,        // 새로 시작하거나 자고 일어난 때 (0 한밤, .5 한낮)
 // [하루 가운데 언제, 빛의 빨강, 초록, 파랑, 등불 세기]. 사이는 부드럽게 이어진다
 light:[[0,.47,.57,.82,1],[.17,.47,.57,.82,1],[.235,.72,.70,.82,.7],[.29,.98,.90,.82,.1],[.34,1,1,1,0],[.66,1,1,1,0],[.73,1,.87,.71,.3],[.775,.86,.70,.69,.85],[.84,.47,.57,.82,1],[1,.47,.57,.82,1]],
 floor:[.38,.46,.64],   // 밤에 비가 와도 이보다 어두워지지 않는다
 name:t=>t<.19||t>=.81?'밤':t<.31?'새벽':t<.69?'낮':'해 질 녘',
 pick:[['새벽',.235],['낮',.5],['해 질 녘',.755],['밤',.93]],
 // 날씨마다 빛에 곱하는 값과 비, 안개, 눈, 구름 그림자의 세기
 kind:{clear:{n:'맑음',mul:[1,1,1],shade:.5},cloud:{n:'흐림',mul:[.84,.87,.92],shade:1},fog:{n:'안개',mul:[.90,.92,.95],fog:1},rain:{n:'비',mul:[.68,.75,.85],rain:1,fog:.25},snow:{n:'눈',mul:[.86,.91,1],snow:1,fog:.2}},
 slot:4,            // 하루에 날씨가 몇 번 바뀔 수 있는지
 // 지역 묶음 [번호, 나올 비율: 맑음, 흐림, 안개, 비, 눈]. 묶음이 같으면 같은 날씨다. 눈은 산과 북쪽 겨울 땅에서만 온다. 셋째 값이 있으면 그 비율을 그대로 쓴다
 flat:[40,22,14,24,0],hill:[40,22,14,12,12],cold:[40,26,12,0,22],   // cold: 비 대신 눈만 오는 겨울 땅

 area:{town:[0],ridge:[0,1],glen:[0,1],busan:[1],nakdong:[1],daegu:[1],palgong:[1,1],bukcheon:[2],saejae:[2,1],sanchae:[2,1],tangeum:[2],namhan:[3],hanyang:[3],tsushima:[4],nagoya:[5],jwasu:[6]},
 at(day,key){const a=SKY.area[key];if(!a)return'clear';const n=Math.floor(day*SKY.slot),v=Math.sin(n*127.1+a[0]*311.7+4.7)*43758.5453,W=a[2]||(a[1]===2?SKY.cold:a[1]?SKY.hill:SKY.flat);let r=(v-Math.floor(v))*100;for(const[i,k]of['clear','cloud','fog','rain','snow'].entries())if((r-=W[i])<0)return k;return'clear'},
 lit(t){const L=SKY.light;let i=1;while(L[i][0]<t)i++;const a=L[i-1],b=L[i],p=(t-a[0])/(b[0]-a[0]||1);return[1,2,3,4].map(j=>a[j]+(b[j]-a[j])*p)}
};
