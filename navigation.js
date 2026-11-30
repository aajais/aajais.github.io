// Use native browser history, including prior sections; direct visits fall back to home.
const initialHistoryLength=history.length;
const backLink=document.querySelector('.persistent-back');
backLink?.addEventListener('click',event=>{
  if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
  if(history.length>1&&(document.referrer||history.length>initialHistoryLength)){event.preventDefault();history.back();}
});
