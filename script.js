const languageButton=document.getElementById('language');let currentLanguage='en';
function setLanguage(language){currentLanguage=language;document.documentElement.lang=language;document.body.classList.toggle('hindi',language==='hi');document.querySelectorAll('[data-en][data-hi]').forEach(element=>{element.innerHTML=element.dataset[language]});languageButton.textContent=language==='en'?'हिन्दी':'English';languageButton.setAttribute('aria-label',language==='en'?'Switch to Hindi':'Switch to English');localStorage.setItem('site-language',language)}
languageButton.addEventListener('click',()=>setLanguage(currentLanguage==='en'?'hi':'en'));
document.querySelector('.menu-toggle').addEventListener('click',()=>document.getElementById('navLinks').classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(link=>link.addEventListener('click',()=>document.getElementById('navLinks').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
// Public responder URL supplied for the patient enquiry form.
const FORM_URL='https://docs.google.com/forms/d/e/1FAIpQLSea63FHXuqxUO3fSTSlZFBUMj-nFm_kKBd8qgjPZJUxqhesEQ/viewform?usp=header';
const formUrl=FORM_URL||localStorage.getItem('patient-form-url');
if(formUrl){const link=document.getElementById('formLink');link.href=formUrl;link.hidden=false;const embed=document.createElement('iframe');embed.title='Patient consultation enquiry form';embed.src=formUrl+(formUrl.includes('?')?'&':'?')+'embedded=true';embed.loading='lazy';embed.referrerPolicy='strict-origin-when-cross-origin';embed.style.cssText='width:100%;height:720px;border:0;margin-top:14px;background:#fff';document.getElementById('formEmbed').replaceChildren(embed);}
const savedLanguage=localStorage.getItem('site-language');if(savedLanguage==='hi')setLanguage('hi');
