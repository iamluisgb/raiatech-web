// Webs de ejemplo: el formulario no envía nada y el aviso de cookies solo se cierra.
// Va en un archivo (no en onclick/onsubmit) porque la política de seguridad de raiatech.com
// no deja ejecutar código escrito dentro del HTML.
document.addEventListener('submit', (e) => { if (e.target.matches('form.form')) e.preventDefault(); });
document.addEventListener('click', (e) => {
  if (e.target.closest('#cookies button')) document.getElementById('cookies')?.remove();
});
