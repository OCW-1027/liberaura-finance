/* 회사별 설정 (데모). 사이트마다 다른 파일은 config.js와 data.js 둘뿐이고 나머지는 같은 파일을 씀 */
var SITE={
  key:'liberaurademo', demo:true,
  fyBase:(function(){var d=new Date();return d.getFullYear()-(d.getMonth()>=5?0:1)-1;})(),   // 늘 「지난 회기 + 이번 회기」가 보이도록
  company:'벨라트레이딩 주식회사(가상)', short:'벨라트레이딩㈜', name:'벨라트레이딩', ja:'ベラトレーディング株式会社', jaShort:'ベラトレーディング',
  note:'가상 회사, 자본금1천만엔, 도쿄도, 소규모법인', bank:'하늘은행', broker:'새벽증권',
  /* 매달 마감 때 확인할 전표: [이름, 설명, 기한(일), 차변, 대변, 적요에 들어가는 말] */
  tasks:[['세무 고문료','매월 10일 지급',10,'536','110','세무 고문료'],
         ['인터넷뱅킹 수수료','매월 21일 인출',21,'536','110','인터넷뱅킹'],
         ['급여·임원보수','25일 지급',25,'510','110',''],
         ['법인카드 결제','26일 인출',26,'230','110','']],
  firebase:null
};
/* 시연에서 입력한 내용은 이 화면이 열려 있는 동안만 유지되고, 새로고침하면 처음 상태로 돌아감 */
(function(){var m={},s={getItem:function(k){return Object.prototype.hasOwnProperty.call(m,k)?m[k]:null;},setItem:function(k,v){m[k]=String(v);},removeItem:function(k){delete m[k];},clear:function(){m={};},key:function(i){return Object.keys(m)[i]||null;},get length(){return Object.keys(m).length;}};
Object.defineProperty(window,'localStorage',{value:s,configurable:true});})();
