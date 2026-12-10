function getConsent(){
  try{ return JSON.parse(localStorage.getItem('consentimiento_cookies')); }catch(e){ return null; }
}
function guardarConsentimiento(analitica, publicidad){
  const c = {analitica: !!analitica, publicidad: !!publicidad, fecha: new Date().toISOString(), version: "1.0"};
  localStorage.setItem('consentimiento_cookies', JSON.stringify(c));
  document.getElementById('banner').style.display='none';
  document.getElementById('modal-cookies').style.display='none';
  aplicarConsentimiento();
}
function aplicarConsentimiento(){
  const c = getConsent();
  if(!c) return;
  if(c.analitica){ if(window.iniciarAnaliticaDemo) window.iniciarAnaliticaDemo(); }
  else { document.cookie = "demo_analitica_id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"; }
  if(c.publicidad){ if(window.iniciarPublicidadDemo) window.iniciarPublicidadDemo(); }
  else { document.cookie = "demo_publicidad_id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"; }
}
function abrirPreferencias(){
  const c = getConsent() || {analitica:false, publicidad:false};
  document.getElementById('check-analitica').checked = c.analitica;
  document.getElementById('check-publicidad').checked = c.publicidad;
  document.getElementById('modal-cookies').style.display='block';
}
function guardarPreferencias(){
  guardarConsentimiento(
    document.getElementById('check-analitica').checked,
    document.getElementById('check-publicidad').checked
  );
}
document.addEventListener('DOMContentLoaded', ()=>{
  if(!getConsent()){ document.getElementById('banner').style.display='block'; }
  aplicarConsentimiento();
});