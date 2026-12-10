function validarListaEspera(){
  const check = document.getElementById('acepto-lista');
  if(!check.checked){
    alert('Tenés que marcar que aceptás la Política de Privacidad y los Términos y Condiciones.');
    return false;
  }
  console.log('Consentimiento lista-espera usuario=' + document.getElementById('correo-lista').value + ' version=1.0 aceptado_en=' + new Date().toISOString());
  alert('¡Gracias! Te avisaremos cuando Calendario de Tareas esté disponible.');
  return false;
}
document.addEventListener('DOMContentLoaded', ()=>{
  const check = document.getElementById('acepto-lista');
  const btn = document.getElementById('btn-lista');
  if(check && btn){
    btn.disabled = true;
    check.addEventListener('change', ()=>{ btn.disabled = !check.checked; });
  }
});