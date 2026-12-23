// Switch to the complete study before jumping to a section outside the short version.
document.addEventListener('DOMContentLoaded',()=>{
 const brief=document.querySelector('.brief-btn');
 if(brief){
  const start=document.querySelector('.begin');
  const full=start.hash, short=document.querySelector('#heard, #decisions');
  brief.addEventListener('click',()=>{
   const active=brief.getAttribute('aria-pressed')==='true';
   start.setAttribute('href',active&&short?'#'+short.id:full);
   start.firstChild.textContent=active?'Read highlights ':'Read the study ';
  });
  document.addEventListener('click',event=>{
   const link=event.target.closest('a[href^="#"]');
   if(!link || brief.getAttribute('aria-pressed')!=='true')return;
   const target=document.getElementById(link.hash.slice(1));
   if(target && !target.getClientRects().length)brief.click();
  },true);
 }
 const sample = document.querySelector('.sampleStudy');
 if (sample) {
  const options = sample.querySelectorAll('.sampleControl button');
  const unit = sample.querySelector('.tally strong');
  const explanation = sample.querySelector('.tally p');
  const messages = [
   ['3 comments','Counting each mention separately makes a single interview look like a recurring theme.'],
   [unit.textContent,explanation.textContent]
  ];
  options.forEach((button,index)=>button.addEventListener('click',()=>{
   options.forEach((item,i)=>item.setAttribute('aria-pressed',String(i===index)));
   [unit.textContent,explanation.textContent] = messages[index];
  }));
 }
 // Undo restores only the last reset. Editing the controls starts a new comparison.
 const reset=document.querySelector('#resetBars,#reset');
 if(reset){
  const fields=[...document.querySelectorAll(reset.id==='resetBars'?'#compare select,#barChoices input':'#price fieldset input')];
  const read=()=>fields.map(el=>el.type==='checkbox'?el.checked:el.value);
  const undo=document.createElement('button');
  undo.className='undoDemo';undo.type='button';undo.textContent='Undo reset';undo.disabled=true;
  reset.after(undo);
  let previous=null;
  const clear=()=>{previous=null;undo.disabled=true};
  fields.forEach(el=>el.addEventListener('change',clear));
  let state;
  reset.addEventListener('click',()=>{state=read()},true);
  reset.addEventListener('click',()=>{
   if(read().some((value,i)=>value!==state[i])){
    previous=state;undo.disabled=false;
   }
  });
  undo.addEventListener('click',()=>{
   if(!previous)return;
   fields.forEach((el,i)=>{el[el.type==='checkbox'?'checked':'value']=previous[i]});
   fields[0].dispatchEvent(new Event('change',{bubbles:true}));
   reset.focus({preventScroll:true});
  });
 }
});
