const trigger=document.querySelector('.menu-trigger');
const menu=document.querySelector('.site-menu');
const closeBtn=document.querySelector('.menu-close');
const menuLinks=menu.querySelectorAll('a');
const statusEl=document.getElementById('status');
const clockEl=document.getElementById('clock');
const form=document.getElementById('booking-form');
const dateInput=form.querySelector('input[name="date"]');

function toggleMenu(open){
  menu.classList.toggle('open',open);
  menu.setAttribute('aria-hidden',String(!open));
  trigger.setAttribute('aria-expanded',String(open));
  document.body.style.overflow=open?'hidden':'';
}
trigger.addEventListener('click',()=>toggleMenu(true));
closeBtn.addEventListener('click',()=>toggleMenu(false));
menuLinks.forEach(link=>link.addEventListener('click',()=>toggleMenu(false)));
document.addEventListener('keydown',e=>{ if(e.key==='Escape') toggleMenu(false); });

function osakaParts(){
  const parts=new Intl.DateTimeFormat('en-GB',{
    timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit',hour12:false,weekday:'short'
  }).formatToParts(new Date()).reduce((acc,p)=>(acc[p.type]=p.value,acc),{});
  return parts;
}
function updateTime(){
  const p=osakaParts();
  const hour=Number(p.hour);
  const open=hour>=18||hour<2;
  statusEl.textContent=open?'OPEN NOW':'CLOSED — BACK AT 18:00';
  clockEl.textContent=`${p.weekday} ${p.hour}:${p.minute}`;
}
updateTime();
setInterval(updateTime,60000);

const today=new Date();
dateInput.min=today.toISOString().split('T')[0];
form.addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(form);
  const subject=encodeURIComponent(`Reservation request / ${data.get('name')} / ${data.get('date')} ${data.get('time')}`);
  const body=encodeURIComponent(
`Name: ${data.get('name')}
Party size: ${data.get('party')}
Date: ${data.get('date')}
Time: ${data.get('time')}
Notes: ${data.get('notes') || 'None'}`);
  window.location.href=`mailto:bookings@denkiramen.jp?subject=${subject}&body=${body}`;
});