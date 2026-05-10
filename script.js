const btnAbrir = document.getElementById('abrir');
const btnCerrar = document.getElementById('cerrar');
const superior = document.querySelector('.superior');
const mensaje = document.querySelector('.mensaje');
const musica = document.getElementById('miMusica'); //esta es la limea que se agrego para la musica

btnAbrir.addEventListener('click', () => {
    superior.classList.add('abrir-superior');

    // Intentamos reproducir la música, pero puede ser bloqueada por el navegador
    musica.play().catch(error => console.log("La reproducción automática fue bloqueada por el navegador."));
    // Esperamos un poquito a que el sobre se abra para subir la carta
    setTimeout(() => {
        mensaje.classList.add('subir-mensaje');
    }, 600);
});

btnCerrar.addEventListener('click', () => {
    mensaje.classList.remove('subir-mensaje');
    
    setTimeout(() => {
        superior.classList.remove('abrir-superior');
    }, 600);
});