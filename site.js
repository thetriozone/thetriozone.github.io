document.querySelectorAll('.lite').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0';f.title='LAST LIGHT trailer';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;const d=document.createElement('div');d.className='video';d.appendChild(f);b.replaceWith(d)}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.sec-head,.card,.gallery figure,.about>*,.stats>*,.worlds>*,.strip .wrap>div,.video').forEach(el=>{el.classList.add('rv');io.observe(el)});
const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);lb.onclick=()=>lb.classList.remove('on');
document.querySelectorAll('.gallery img').forEach(i=>{i.style.cursor='zoom-in';i.onclick=()=>{lb.firstChild.src=i.src;lb.classList.add('on')}});
addEventListener('scroll',()=>document.querySelector('.nav').classList.toggle('solid',scrollY>40),{passive:true});
