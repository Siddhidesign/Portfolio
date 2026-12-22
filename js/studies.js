// A section link always leads to visible content, even from the short version.
document.addEventListener('DOMContentLoaded',()=>{
 const brief=document.querySelector('.brief-btn');
 if(brief){
  const start=document.querySelector('.begin');
  const full=start.hash, short=document.querySelector('#heard, #decisions');
  brief.addEventListener('click',()=>{
   const active=brief.getAttribute('aria-pressed')==='true';
   start.hash=active&&short?'#'+short.id:full;
   start.firstChild.textContent=active?'Read highlights ':'Read the study ';
  });
  document.addEventListener('click',event=>{
   const link=event.target.closest('a[href^="#"]');
   if(link && document.documentElement.classList.contains('brief') &&
     document.getElementById(link.hash.slice(1))?.closest('section')?.hidden===false &&
     !document.getElementById(link.hash.slice(1)).getClientRects().length) brief.click();
  },true);
 }
});
