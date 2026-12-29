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
