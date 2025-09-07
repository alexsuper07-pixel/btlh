// Pedir el nombre del alumno al cargar la página
const nombreAlumno = prompt("Por favor, ingresa tu nombre:");

// Mostrar el nombre del alumno en la página
if (nombreAlumno) {
    document.getElementById('nombre-alumno').textContent = `Alumno: ${nombreAlumno}`;
} else {
    document.getElementById('nombre-alumno').textContent = `Alumno: (Anónimo)`;
}

function calcularNota() {
    const respuestasCorrectas = {
        p1: 'b',
        p2: 'c',
        p3: 'c',
        p4: 'c',
        p5: 'b',
        p6: 'a',
        p7: 'c',
        p8: 'd',
        p9: 'b',
        p10: 'c'
    };

    let totalRespuestasCorrectas = 0;
    const totalPreguntas = 10;

    for (let i = 1; i <= totalPreguntas; i++) {
        const nombrePregunta = `p${i}`;
        const respuestaSeleccionada = document.querySelector(`input[name="${nombrePregunta}"]:checked`);

        if (respuestaSeleccionada) {
            if (respuestaSeleccionada.value === respuestasCorrectas[nombrePregunta]) {
                totalRespuestasCorrectas++;
            }
        }
    }

    const nota = (totalRespuestasCorrectas / totalPreguntas) * 10;
    
    const resultadoDiv = document.getElementById('resultado');
    
    // Muestra el resultado y un mensaje
    let mensaje = "";
    if (nota >= 8) {
        mensaje = "¡Excelente, sigue así! 🎉";
    } else if (nota >= 6) {
        mensaje = "Buen trabajo, pero hay espacio para mejorar. 👍";
    } else {
        mensaje = "Es necesario repasar los conceptos básicos. 📚";
    }

    resultadoDiv.innerHTML = `
        <p>¡${nombreAlumno || 'Anónimo'}!, tus respuestas correctas: ${totalRespuestasCorrectas} de ${totalPreguntas}</p>
        <p>Tu nota es: ${nota.toFixed(2)}</p>
        <p>${mensaje}</p>
    `;

    // Inhabilita los inputs y el botón, y desmarca las opciones
    const inputs = document.querySelectorAll('#examenForm input');
    inputs.forEach(input => {
        input.checked = false;
        input.disabled = true;
    });

    const botonCalcular = document.querySelector('button');
    botonCalcular.disabled = true;
}