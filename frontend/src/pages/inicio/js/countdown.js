simplyCountdown('#cuenta', {
    year: 2025, // Año objetivo (obligatorio)
    month: 10, // Mes objetivo (obligatorio) [1-12]
    day: 22, // Día objetivo (obligatorio) [1-31]
    hours: 0, // Hora de inicio [0-23]
    minutes: 0, // Minutos [0-59]
    seconds: 0, // Segundos [0-59]

    // Palabras mostradas en el contador
    words: {
        days: 'Día',
        hours: 'Hora',
        minutes: 'Minuto',
        seconds: 'Segundo',
        pluralLetter: 's' // Letra para pluralizar
    },
    plural: true, // Usar plural automáticamente

    inline: false, // true para mostrar en línea (ejemplo: 2 días, 4 horas...)
    inlineClass: 'simply-countdown-inline', // Clase CSS si es en línea

    enableUtc: true, // Usar tiempo UTC

    onEnd: function() {
        // Acción cuando termina la cuenta regresiva
        document.getElementById('portada').classList.add('oculta');
        return;
    },

    refresh: 1000, // Frecuencia de actualización en milisegundos (1s)
    sectionClass: 'simply-section', // Clase para cada bloque (días, horas, etc.)
    amountClass: 'simply-amount', // Clase para el número
    wordClass: 'simply-word', // Clase para la palabra (día, hora, etc.)
    zeroPad: false, // Añadir cero a la izquierda si es necesario
    countUp: false // false para cuenta regresiva, true para contar hacia arriba
});
