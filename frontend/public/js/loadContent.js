// Función para cargar contenido
function loadContent(sectionId, fileName) {
    console.log('🔍 Intentando cargar:', sectionId, 'desde:', 'pages/' + fileName);
    
    fetch('pages/' + fileName)
        .then(response => {
            console.log(' Respuesta del servidor:', response.status, response.statusText);
            if (!response.ok) {
                throw new Error('Error ' + response.status + ': ' + response.statusText);
            }
            return response.text();
        })
        .then(html => {
            console.log(' Contenido recibido para:', sectionId);
            document.getElementById(sectionId).innerHTML = html;
        })
        .catch(error => {
            console.error(' Error cargando ' + sectionId + ':', error);
            document.getElementById(sectionId).innerHTML = `
                <div class="container">
                    <div class="section-header">
                        <h2>${sectionId.toUpperCase()}</h2>
                        <p>Error cargando el contenido: ${error.message}</p>
                    </div>
                </div>
            `;
        });
}

// Cargar cuando la página esté lista
document.addEventListener('DOMContentLoaded', function() {
    console.log(' DOM cargado, iniciando carga de secciones...');
    
    loadContent('invitados', 'invitados.html');
    loadContent('programa', 'programa.html');
    loadContent('lugar', 'lugar.html');
    loadContent('galeria', 'galeria.html');
    loadContent('patrocinadores', 'patrocinadores.html');
    loadContent('acercajatic', 'acercajatic.html');
});

// Navegación suave
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('nav-link')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

