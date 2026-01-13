let player;
function onYouTubeIframeAPIReady(){
  player=new YT.Player('ytplayer',{
    videoId:'dQw4w9WgXcQ',
    events:{onReady:e=>e.target.setVolume(80)}
  });
}
function setSpeed(v){player?.setPlaybackRate(parseFloat(v))}
function setVol(v){player?.setVolume(parseInt(v))}
