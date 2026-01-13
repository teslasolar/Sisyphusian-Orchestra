document.addEventListener('DOMContentLoaded',()=>{
  const dirs=['give','run','make'];
  const grid=document.querySelector('.grid');
  dirs.forEach(d=>{
    const f=document.createElement('iframe');
    f.src=`never/gonna/${d}/index.html`;
    grid.appendChild(f);
  });
});
