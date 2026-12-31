(() => {
 const key='steve-site-language', btn=document.querySelector('.language');
 // English-first release: keep bilingual bindings and code reversible; the hidden control disables locale selection.
 const languageEnabled=!!btn&&!btn.hidden;
 const initial=languageEnabled?new URLSearchParams(location.search).get('lang'):null;
 let lang=initial==='zh'||initial==='en'?initial:'en';
 if(initial==='zh'||initial==='en'){try{localStorage.setItem(key,lang)}catch{}}
 else if(languageEnabled){try{lang=localStorage.getItem(key)||localStorage.getItem('steve-horizon-locale')||'en'}catch{}}
 const nodes=[...document.querySelectorAll('[data-zh]')].map(n=>[n,n.dataset.en||n.textContent,n.dataset.zh]);
 const labels=[...document.querySelectorAll('[data-zh-label]')].map(n=>[n,n.getAttribute('aria-label'),n.dataset.zhLabel]);
 const links=[...document.querySelectorAll('a[data-site]')].map(n=>[n,n.getAttribute('href')]);
 function set(persist=false){
  const zh=lang==='zh';document.documentElement.lang=zh?'zh-Hans':'en';
  for(const [n,en,cn] of nodes)n.textContent=zh?cn:en;
  for(const [n,en,cn] of labels)n.setAttribute('aria-label',zh?cn:en);
  const title=document.querySelector('title');
  if(title?.dataset.zh){title.dataset.en??=title.textContent;title.textContent=zh?title.dataset.zh:title.dataset.en;}
  if(btn){(btn.firstElementChild||btn).textContent=zh?'EN':'中文';btn.setAttribute('aria-label',zh?'Switch to English':'切换到中文');}
  for(const [a,href] of links){
   const url=new URL(href,location.href);
   const web=/^https?:$/.test(location.protocol);
   if(!languageEnabled)url.searchParams.delete('lang');
   else if(!web||initial)url.searchParams.set('lang',zh?'zh':'en');
   a.href=url.href;
  }
  if(persist){
   try{localStorage.setItem(key,lang)}catch{}
   if(location.protocol==='file:'||initial){
    try{const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(history.state,'',u);}catch{}
   }
  }
 }
 if(languageEnabled)btn?.addEventListener('click',()=>{lang=lang==='zh'?'en':'zh';set(true)});
 const status=document.querySelector('[data-copy-status]');
 let copyTimer;
 for(const b of document.querySelectorAll('[data-copy]'))b.addEventListener('click',async()=>{
  const v=b.dataset.copy;
  let ok=false;
  try{await navigator.clipboard.writeText(v);ok=true}catch{
   const d=document.createElement('textarea');d.value=v;d.setAttribute('readonly','');d.style.cssText='position:fixed;left:-9999px;top:0';document.body.append(d);d.select();
   try{ok=document.execCommand('copy')}catch{}d.remove();b.focus();
  }
  if(!ok){const v=b.querySelector('.contact-value');if(v){const r=document.createRange();r.selectNodeContents(v);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(r);}}
  if(status)status.textContent=lang==='zh'?(ok?'已复制':'无法自动复制，请手动复制。'):(ok?'Copied to clipboard.':'Could not copy automatically. Select and copy the value.');
  if(ok){b.dataset.copied='true';clearTimeout(copyTimer);copyTimer=setTimeout(()=>{document.querySelectorAll('[data-copied]').forEach(x=>delete x.dataset.copied);if(status)status.textContent='';},2200);}
 });
 set();
})();
