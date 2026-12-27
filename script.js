/* Avci Studio — gallery, mobile menu, enquiry preview and booking terms. */

// Shared motion preference for the homepage controls.
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');

const menu = document.querySelector('#menuToggle');
const links = document.querySelector('#navLinks');
const menuLabel = document.querySelector('#menuLabel');
function closeMenu(){
  links.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menuLabel.textContent = 'Menu';
}
menu.addEventListener('click',()=>{
  const open=links.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
  menuLabel.textContent=open?'Close':'Menu';
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
document.addEventListener('click',e=>{if(links.classList.contains('open')&&!e.target.closest('#header'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){closeMenu();menu.focus()}});
window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu()});
const header=document.querySelector('#header');
function updateHeader(){header.classList.toggle('scrolled',window.scrollY>20)}
window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
const enquiryForm=document.getElementById('form');
const requestedService=new URLSearchParams(location.search).get('service');
const serviceSelect=document.getElementById('service');
if(requestedService && [...serviceSelect.options].some(option=>option.value===requestedService)) serviceSelect.value=requestedService;
const draft=document.querySelector('#draft');
const generated=document.querySelector('#generated');
const copyState=document.querySelector('#copyState');
const enquiryFields=[...enquiryForm.querySelectorAll('input:not([readonly]),select,textarea:not([readonly])')];
function invalidateDraft(){
  generated.classList.remove('visible');
  draft.value='';
  copyState.textContent='';
}
enquiryFields.forEach(field=>{field.addEventListener('input',()=>{field.setCustomValidity('');invalidateDraft()});field.addEventListener('change',()=>{field.setCustomValidity('');invalidateDraft()})});
document.querySelectorAll('[data-service]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelector('#service').value=button.dataset.service;
  invalidateDraft();
  const contact=document.querySelector('#contact');
  contact.focus({preventScroll:true});
  contact.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
}));
enquiryForm.addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('name'), message=document.getElementById('message');
  if(!name.value.trim()){name.setCustomValidity('Please enter your name.');name.reportValidity();return}
  if(!message.value.trim()){message.setCustomValidity('Please tell us about your project.');message.reportValidity();return}
  const data=new FormData(e.currentTarget);
  draft.value='Name: '+data.get('name').trim()+'\nEmail: '+data.get('email').trim()+'\nService: '+data.get('service')+'\nTerms & conditions: '+(data.get('termsAccepted')==='yes'?'Accepted':'Not accepted')+'\n\n'+data.get('message').trim();
  generated.classList.add('visible');
  copyState.textContent='';
  draft.focus();
});
enquiryForm.querySelector('button[type="submit"]').disabled=false;
document.querySelector('#copy').addEventListener('click',async ()=>{
  const draft=document.querySelector('#draft');
  const status=document.querySelector('#copyState');
  try{await navigator.clipboard.writeText(draft.value);status.textContent='Copied.'}
  catch{draft.focus();draft.select();status.textContent='Text selected. Use your device’s Copy command.'}
});

// A footer link, bookmarked clause or shared terms URL opens the legal section.
const termsDisclosure = document.getElementById('terms');
function revealTermsFromLocation(){
  if(location.hash==='#terms'||/^#term-(?:[1-9]|1[0-2]|agreement)$/.test(location.hash)){
    termsDisclosure.open=true;
    const destination=document.getElementById(location.hash.slice(1));
    if(destination)requestAnimationFrame(()=>destination.scrollIntoView({block:'start',behavior:reduced.matches||document.documentElement.classList.contains('studio-direct-anchor')?'instant':'smooth'}));
  }
}
document.querySelectorAll('[data-open-terms]').forEach(link=>link.addEventListener('click',()=>{termsDisclosure.open=true;}));
termsDisclosure.addEventListener('toggle',()=>{
  // A collapsed section should not reopen simply because its old fragment remains.
  if(!termsDisclosure.open&&(location.hash==='#terms'||/^#term-(?:[1-9]|1[0-2]|agreement)$/.test(location.hash))){
    history.replaceState(null,'',location.href.split('#')[0]);
  }
});
window.addEventListener('hashchange',revealTermsFromLocation);
revealTermsFromLocation();
document.querySelector(".marquee-toggle")
    ?.addEventListener("click", function () {
        const paused = document
            .querySelector(".studio-marquee")
            .classList.toggle("is-paused");

        this.textContent = paused ? "Play" : "Pause";
    });

/* AVCI STUDIO — WORK DROPDOWN */
(() => {
    const workMenu = document.getElementById("workMenu");
    const toggle = document.getElementById("workMenuToggle");
    const dropdown = document.getElementById("workDropdown");
    if (!workMenu || !toggle || !dropdown) return;

    const desktop = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)");

    function setOpen(open) {
        dropdown.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
    }

    workMenu.addEventListener("pointerenter", event => {
        if (desktop.matches && event.pointerType === "mouse") setOpen(true);
    });

    workMenu.addEventListener("pointerleave", event => {
        if (desktop.matches && event.pointerType === "mouse" &&
            !workMenu.contains(document.activeElement)) setOpen(false);
    });

    toggle.addEventListener("click", event => {
        setOpen(desktop.matches && event.detail > 0 ? true : dropdown.hidden);
    });

    workMenu.addEventListener("focusout", event => {
        if (!workMenu.contains(event.relatedTarget)) setOpen(false);
    });

    workMenu.addEventListener("keydown", event => {
        if (event.key === "Escape" && !dropdown.hidden) {
            event.stopPropagation();
            setOpen(false);
            toggle.focus();
        }
    });

    document.addEventListener("click", event => {
        if (!workMenu.contains(event.target)) setOpen(false);
    });

    dropdown.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => setOpen(false));
    });

    document.getElementById("menuToggle")?.addEventListener("click", () => setOpen(false));
    desktop.addEventListener("change", () => setOpen(false));
    window.addEventListener("pageshow", () => setOpen(false));
})();
