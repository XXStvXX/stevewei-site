/* M3-WE-01: on the homepage, Home and both logos request the existing first chapter. */
(()=>{
 const home=document.querySelector('.mast nav a[data-m3-home]');
 const first=document.querySelector('.scene-indicator [data-go="origin"]');
 if(!home||!first)return;
 for(const link of [home,document.querySelector('.mast .wordmark'),document.querySelector('.footer-signature')]){
  if(!link)continue;
  link.addEventListener('click',event=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.hasAttribute('download')||(link.target&&link.target!=='_self'))return;
   event.preventDefault();
   if(document.documentElement.classList.contains('live')) first.click();
   else document.querySelector('#home')?.scrollIntoView();
  });
 }
})();
