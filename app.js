const screens=[...document.querySelectorAll('.screen')];
function go(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));}
document.addEventListener('click',e=>{
  const nav=e.target.closest('[data-go]');
  if(nav) go(nav.dataset.go);
  const ans=e.target.closest('[data-answer]');
  if(ans){
    const fb=document.getElementById('feedback');
    if(ans.dataset.answer==='ok'){
      fb.textContent='Correcto. La pendiente de v-t corresponde a la aceleración.';
    }else{
      fb.textContent='Revisa el concepto: pendiente = cambio de velocidad / tiempo.';
    }
  }
});
