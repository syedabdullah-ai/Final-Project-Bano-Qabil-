document.addEventListener('DOMContentLoaded',()=>{
  const form=document.getElementById('myForm'), status=document.getElementById('error-message'), draft=document.getElementById('draft');
  form.addEventListener('submit',event=>{event.preventDefault();const message=document.getElementById('message').value.trim();if(!message){status.textContent='Please enter a fictional support message.';return;}draft.value='Jazmin Collection demo — '+document.getElementById('topic').value+'\n\n'+message;draft.hidden=false;document.getElementById('draft-label').hidden=false;status.textContent='Draft prepared locally. No message was sent.';});
});
