document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-prompt-btn');
    const taskSelect = document.getElementById('task-select');
    const courseInput = document.getElementById('course-input');
    const generatedPromptTextarea = document.getElementById('generated-prompt');

    const prompts = {
        inscripcion: "Hola, mi nombre es [Tu Nombre] y estoy muy interesado/a en inscribirme en el curso de [Nombre del Curso]. ¿Podrían indicarme cuáles son los pasos a seguir, las fechas de inicio y los requisitos? Muchas gracias.",
        consulta: "Buenas tardes, quisiera recibir más información sobre el curso de [Nombre del Curso]. Me gustaría saber más sobre el temario, la modalidad de cursada y los costos. Quedo a la espera de su respuesta. Saludos.",
        duda: "Estimados, tengo una consulta administrativa. Mi nombre es [Tu Nombre] y [Explica tu duda aquí]. ¿Podrían ayudarme a resolverlo? Gracias de antemano."
    };

    generateBtn.addEventListener('click', () => {
        const selectedTask = taskSelect.value;
        const courseName = courseInput.value.trim();
        let promptTemplate = prompts[selectedTask];

        if (selectedTask === 'inscripcion' || selectedTask === 'consulta') {
            if (courseName === '') {
                alert('Por favor, ingresa el nombre del curso.');
                return;
            }
            promptTemplate = promptTemplate.replace('[Nombre del Curso]', courseName);
        }

        generatedPromptTextarea.value = promptTemplate;
    });
});
