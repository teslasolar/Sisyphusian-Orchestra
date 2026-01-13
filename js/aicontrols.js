const modes={
  original:{speed:1,filter:'none',label:'Original 1987'},
  vaporwave:{speed:0.75,filter:'hue-rotate(180deg) saturate(1.5)',label:'Vaporwave'},
  nightcore:{speed:1.25,filter:'hue-rotate(300deg) brightness(1.2)',label:'Nightcore'},
  lofi:{speed:0.85,filter:'sepia(0.4) contrast(0.9)',label:'Lo-Fi Chill'},
  golden:{speed:1,filter:'sepia(0.2) saturate(1.3)',label:'φ Golden Ratio'}
};
function setMode(m){
  const c=modes[m];
  if(!c)return;
  document.getElementById('ytplayer').style.filter=c.filter;
  setSpeed(c.speed);
  document.getElementById('modelbl').textContent=c.label;
}
