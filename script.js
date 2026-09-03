const menuBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuBtn?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuBtn?.setAttribute('aria-expanded','false');}));

const observer = new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const searchInput=document.getElementById('searchInput');
const rankFilter=document.getElementById('rankFilter');
const resultCount=document.getElementById('resultCount');
const rows=[...document.querySelectorAll('#rosterTable tbody tr')];
function filterRoster(){
  const q=(searchInput?.value||'').toLowerCase().trim();
  const group=rankFilter?.value||'all';
  let visible=0;
  rows.forEach(row=>{
    const text=row.textContent.toLowerCase();
    const matchText=!q||text.includes(q);
    const matchGroup=group==='all'||row.dataset.group===group;
    const show=matchText&&matchGroup;
    row.style.display=show?'':'none';
    if(show) visible++;
  });
  if(resultCount) resultCount.textContent=`${visible} ${visible===1?'registro':'registros'}`;
}
searchInput?.addEventListener('input',filterRoster);
rankFilter?.addEventListener('change',filterRoster);

const modal=document.getElementById('docModal');
const modalTitle=document.getElementById('modalTitle');
document.querySelectorAll('.doc-action').forEach(btn=>btn.addEventListener('click',()=>{
  modalTitle.textContent=btn.dataset.doc||'Documento';
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
}));
document.querySelectorAll('[data-close-modal]').forEach(el=>el.addEventListener('click',()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}});

const form=document.getElementById('contactForm');
const feedback=document.getElementById('formFeedback');
form?.addEventListener('submit',e=>{e.preventDefault();feedback.textContent='Mensagem registrada no portal institucional.';form.reset();});
