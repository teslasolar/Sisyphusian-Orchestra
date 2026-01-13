document.addEventListener('DOMContentLoaded',async()=>{
  // Load player component
  const ph=document.getElementById('player');
  if(ph){
    const r=await fetch('components/player.html');
    ph.innerHTML=await r.text();
  }
  // Load subdir iframes
  const dirs=['give','run','make'];
  const grid=document.querySelector('.grid');
  dirs.forEach(d=>{
    const f=document.createElement('iframe');
    f.src=`never/gonna/${d}/index.html`;
    grid.appendChild(f);
  });
});
