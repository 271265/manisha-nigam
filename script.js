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
const params=new URLSearchParams(location.search);
const requestedLanguage=params.get('lang');
if(requestedLanguage==='hi'||requestedLanguage==='en')setLanguage(requestedLanguage);else if(localStorage.getItem('site-language')==='hi')setLanguage('hi');
if(params.get('popup')==='photo'){
  const overlay=document.createElement('div');overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Prof (Dr.) Manisha Nigam');
  overlay.style.cssText='position:fixed;inset:0;z-index:1000;background:rgba(18,35,29,.76);display:grid;place-items:center;padding:18px;';
  const card=document.createElement('div');card.style.cssText='position:relative;width:min(390px,100%);max-height:92vh;overflow:auto;background:#fff;padding:12px;box-shadow:0 20px 70px #0005;text-align:center;';
  const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label',currentLanguage==='hi'?'बंद करें':'Close');close.style.cssText='position:absolute;right:17px;top:17px;z-index:1;border:0;border-radius:50%;width:38px;height:38px;background:#fff;color:#183f36;font-size:27px;cursor:pointer;box-shadow:0 2px 8px #0002;';
  const photo=document.createElement('img');photo.src='manisha-nigam.png';photo.alt=currentLanguage==='hi'?'प्रो. (डॉ.) मनीषा निगम':'Prof (Dr.) Manisha Nigam';photo.style.cssText='display:block;width:100%;max-height:67vh;object-fit:cover;object-position:center 26%;';
  const name=document.createElement('strong');name.textContent='Prof (Dr.) Manisha Nigam';name.style.cssText='display:block;padding:12px 8px 2px;color:#183f36;font-size:17px;';
  const credentials=document.createElement('span');credentials.textContent='MBBS, M.S. (Surgery)';credentials.style.cssText='display:block;padding:0 8px 10px;color:#59635c;font-size:13px;';
  function dismiss(){overlay.remove();}
  close.addEventListener('click',dismiss);overlay.addEventListener('click',event=>{if(event.target===overlay)dismiss()});
  function onEscape(event){if(event.key==='Escape'&&overlay.isConnected){dismiss();document.removeEventListener('keydown',onEscape)}}document.addEventListener('keydown',onEscape);
  card.append(close,photo,name,credentials);overlay.append(card);document.body.append(overlay);close.focus();
}
