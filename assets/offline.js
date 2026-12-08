(()=>{
 const $=s=>document.querySelector(s);
 const normalize=s=>s.toLocaleLowerCase('uk').replace(/[’'ʼ№.,–—-]/g,'').replace(/\s+/g,' ').trim();
 function bind(){
  const input=$('#find'),group=$('#filter');
  if(input){
   const update=()=>{
    const words=normalize(input.value).split(' ');let total=0;
    document.querySelectorAll('[data-category]').forEach(block=>{
     let n=0;
     block.querySelectorAll('.work').forEach(row=>{
      const text=normalize(block.dataset.category+' '+block.querySelector('h2').textContent+' '+row.textContent+' '+(row.dataset.key||''));
      const ok=(!group.value||group.value===block.dataset.category)&&words.every(w=>text.includes(w));
      row.hidden=!ok;if(ok)n++;
     });
     block.hidden=!n;total+=n;
    });
    $('#found').textContent=total?'Знайдено матеріалів — '+total:'Збігів немає. Змініть запит або виберіть усі розділи.';
   };
   input.oninput=update;group.onchange=update;$('#clear').onclick=()=>{input.value='';group.value='';update();input.focus()};update();
  }
 }
 window.offlineBind=bind;bind();
})();
