// a) Lógica de Cambio de Modo Claro / Oscuro
const themeToggleBtn = document.getElementById('themeToggle');
const body = document.body;

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    body.classList.toggle('light-mode');
});

// b) Web Speech API - Texto a voz
const btnLeerMision = document.getElementById('btnLeerMision');
const misionText = document.getElementById('misionText').innerText;

btnLeerMision.addEventListener('click', () => {
    if ('speechSynthesis' in window) {
        const speech = new SpeechSynthesisUtterance(misionText);
        speech.lang = 'es-GT';
        window.speechSynthesis.speak(speech);
    } else {
        alert("Tu navegador no soporta la API de texto a voz.");
    }
});

// c) Validación de Formulario (Campos vacíos y alerta de confirmación)
const form = document.getElementById('energiaForm');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const consumo = document.getElementById('consumo').value;
    const fuente = document.getElementById('fuente').value;

    if (consumo.trim() === '' || fuente === '') {
        alert("Error: Todos los campos del formulario son obligatorios.");
    } else {
        alert(`[SIMULACIÓN EXITOSA]\n\nSe ha registrado un consumo de ${consumo} kWh mediante fuente de tipo: ${fuente}.`);
        form.reset();
    }
});

// d) API de Geolocalización (Captura de coordenadas)
const btnGeo = document.getElementById('btnGeo');
const gpsOutput = document.getElementById('gpsOutput');

btnGeo.addEventListener('click', () => {
    if ("geolocation" in navigator) {
        gpsOutput.innerText = "Buscando satélites...";
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude.toFixed(6);
                const lon = position.coords.longitude.toFixed(6);
                gpsOutput.innerText = `Lat: ${lat} | Lon: ${lon}`;
            },
            (error) => {
                gpsOutput.innerText = "Acceso a ubicación denegado.";
            }
        );
    } else {
        gpsOutput.innerText = "Geolocalización no soportada.";
    }
});

// e) Renderizado Dinámico en Canvas (Primer Nombre Autoría)
window.addEventListener('load', () => {
    const canvas = document.getElementById('firmaCanvas');
    if (canvas.getContext) {
        const ctx = canvas.getContext('2d');
        
        // Limpiar y estilizar fondo del lienzo
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Dibujo de firma
        ctx.font = 'italic bold 16px sans-serif';
        ctx.fillStyle = '#27ae60';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Juan Diego', canvas.width / 2, canvas.height / 2);
    }
});