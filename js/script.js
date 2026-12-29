const menuBtn=document.getElementById('menuBtn'),navlinks=document.getElementById('navlinks');
menuBtn.addEventListener('click',()=>{navlinks.classList.toggle('open');menuBtn.innerHTML=navlinks.classList.contains('open')?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';});
navlinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navlinks.classList.remove('open');menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>';}));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target);}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach((el,index)=>{
 const siblings=el.parentElement?.querySelectorAll('.reveal')||[];
 const siblingIndex=[...siblings].indexOf(el);
 el.style.setProperty('--reveal-delay',`${Math.min(siblingIndex,5)*70}ms`);
 observer.observe(el);
});
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{const select=document.getElementById('service');select.value=link.dataset.service;}));
document.getElementById('leadForm').addEventListener('submit',function(e){
 e.preventDefault();
 const name=document.getElementById('name').value.trim(),phone=document.getElementById('phone').value.trim(),service=document.getElementById('service').value,city=document.getElementById('city').value.trim(),size=document.getElementById('size').value.trim(),message=document.getElementById('message').value.trim();
 const body=`Namaste Krishna Kabutar Jali! Mujhe bird netting service ke liye quote chahiye.%0A%0A*Naam:* ${encodeURIComponent(name)}%0A*Mobile:* ${encodeURIComponent(phone)}%0A*Service:* ${encodeURIComponent(service)}%0A*City/Area:* ${encodeURIComponent(city)}%0A*Approx. Size:* ${encodeURIComponent(size||'Not sure')}%0A*Requirement:* ${encodeURIComponent(message||'Please contact me.')}`;
 window.open('https://wa.me/917597329175?text='+body,'_blank','noopener');
});
document.getElementById('year').textContent=new Date().getFullYear();

const scrollPigeon=document.getElementById('scrollPigeon');
let pigeonCycle=0;
let pigeonRaf=0;
let atTop=false;
let pigeonDragging=false;
let pigeonOffsetX=0;
let pigeonOffsetY=0;

scrollPigeon.addEventListener('pointerdown',(event)=>{
 pigeonDragging=true;
 const rect=scrollPigeon.getBoundingClientRect();
 pigeonOffsetX=event.clientX-rect.left;
 pigeonOffsetY=event.clientY-rect.top;
 scrollPigeon.setPointerCapture(event.pointerId);
 scrollPigeon.classList.add('is-dragging');
 scrollPigeon.classList.add('is-visible');
 event.preventDefault();
});

function movePigeon(event){
 if(!pigeonDragging)return;
 scrollPigeon.style.left=`${event.clientX-pigeonOffsetX}px`;
 scrollPigeon.style.top=`${event.clientY-pigeonOffsetY}px`;
 scrollPigeon.style.transform='scale(1.5)';
 event.preventDefault();
}

scrollPigeon.addEventListener('pointermove',movePigeon,{passive:false});
document.addEventListener('pointermove',movePigeon,{passive:false});

function stopDragging(event){
 if(!pigeonDragging)return;
 pigeonDragging=false;
 scrollPigeon.classList.remove('is-dragging');
 if(event.pointerId&&scrollPigeon.hasPointerCapture(event.pointerId)){
  scrollPigeon.releasePointerCapture(event.pointerId);
 }
 scrollPigeon.style.left='';
 scrollPigeon.style.top='';
 cancelAnimationFrame(pigeonRaf);
 pigeonRaf=requestAnimationFrame(updateScrollPigeon);
}

scrollPigeon.addEventListener('pointerup',stopDragging);
scrollPigeon.addEventListener('pointercancel',stopDragging);
document.addEventListener('pointerup',stopDragging);
document.addEventListener('pointercancel',stopDragging);

function updateScrollPigeon(){
 if(pigeonDragging)return;
 const scrollRange=Math.max(document.documentElement.scrollHeight-window.innerHeight,1);
 const progress=Math.min(Math.max(window.scrollY/scrollRange,0),1);
 const travel=Math.max(window.innerWidth+180,520);
 const forwardBack=Math.sin(progress*Math.PI*10)*Math.min(window.innerWidth*.28,180);
 const x=-180+progress*travel+forwardBack;
 const y=Math.sin(progress*Math.PI*8)*24+(progress*progress*18);
 const scale=1.5+Math.sin(progress*Math.PI*4)*.06;
 const tilt=Math.sin(progress*Math.PI*10)*7;

 scrollPigeon.style.transform=`translate3d(${x}px,${y}px,0) scale(${scale}) rotate(${tilt}deg)`;
 scrollPigeon.classList.toggle('is-visible',window.scrollY>35);

 if(window.scrollY<35&&!atTop){
  atTop=true;
  pigeonCycle++;
  scrollPigeon.src=`ANIMATED VIDEO/Flapping Pigeon Animation Frames.gif?cycle=${pigeonCycle}`;
 }else if(window.scrollY>=35){
  atTop=false;
 }
}

window.addEventListener('scroll',()=>{
 cancelAnimationFrame(pigeonRaf);
 pigeonRaf=requestAnimationFrame(updateScrollPigeon);
},{passive:true});
window.addEventListener('resize',updateScrollPigeon);
updateScrollPigeon();
