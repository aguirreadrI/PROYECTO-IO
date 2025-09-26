document.addEventListener('DOMContentLoaded', () => {

    // --- DATOS COMPARTIDOS ---
    const cursos = [
        { id: 'cocinero', nombre: 'Cocinero/a Para Comedor Escolar', desc: 'Aprende a preparar menús nutritivos y seguros para comedores.', icono: 'utensils' },
        { id: 'panadero', nombre: 'Panadera/o', desc: 'Fórmate en las técnicas de panadería y pastelería artesanal.', icono: 'bread-slice' },
        { id: 'protocolo', nombre: 'Auxiliar De Protocolo Y Ceremonial', desc: 'Organiza y gestiona eventos aplicando normas de protocolo.', icono: 'book-open' },
        { id: 'diseno1', nombre: 'Técnicas De Diseño Gráfico Nivel I', desc: 'Iníciate en el diseño gráfico digital y el manejo de sistemas.', icono: 'palette' },
        { id: 'diseno2', nombre: 'Técnicas De Diseño Gráfico Nivel II', desc: 'Avanza en tus conocimientos de diseño gráfico y sistemas.', icono: 'layer-group' },
        { id: 'habil', nombre: 'Habilidades Digitales', desc: 'Adquiere competencias digitales fundamentales para el trabajo actual.', icono: 'keyboard' },
        { id: 'clima', nombre: 'Instalador/a De Equipos De Climatización', desc: 'Instala y repara sistemas de aire acondicionado y calefacción.', icono: 'snowflake' },
        { id: 'ia', nombre: 'Capacitación En Inteligencia Artificial', desc: 'Descubre los fundamentos y aplicaciones prácticas de la IA.', icono: 'robot' },
        { id: 'soldador', nombre: 'Soldador/a Básico', desc: 'Aprende las técnicas fundamentales de soldadura por arco.', icono: 'bolt' },
        { id: 'audio', nombre: 'Editora/or Audiovisual', desc: 'Edita y postproduce contenido de video y audio de forma profesional.', icono: 'film' },
        { id: 'edificios', nombre: 'Mantenimiento De Edificios', desc: 'Realiza el mantenimiento preventivo y correctivo de infraestructuras.', icono: 'hard-hat' },
        { id: 'refri', nombre: 'Reparador/a De Refrigeradores', desc: 'Diagnostica y repara fallas en sistemas de refrigeración familiar.', icono: 'tools' },
        { id: 'cad', nombre: 'Diseño Asistido Por Computadora (CAD)', desc: 'Utiliza software CAD para la creación de planos y diseños técnicos.', icono: 'drafting-compass' },
        { id: 'cad2', nombre: 'Diseño Asistido Por Computadora Avanzado', desc: 'Profundiza en el uso de herramientas CAD para proyectos complejos.', icono: 'ruler-combined' },
        { id: 'ambiente', nombre: 'Administración Del Medio Ambiente', desc: 'Gestiona recursos y normativas para la protección del medio ambiente.', icono: 'leaf' },
        { id: 'robotica', nombre: 'Robótica Y Automatización', desc: 'Iníciate en el diseño y programación de sistemas robóticos.', icono: 'cogs' },
        { id: 'conservas', nombre: 'Elaboración De Conservas', desc: 'Aprende los procesos industriales para la conservación de alimentos.', icono: 'jar' },
        { id: 'paneles', nombre: 'Montador/a De Paneles Y Cielorrasos', desc: 'Instala estructuras de construcción en seco como paneles y cielorrasos.', icono: 'building' },
        { id: 'emprender', nombre: 'Habilidades Para Emprender', desc: 'Desarrolla las capacidades para iniciar y gestionar tu propio negocio.', icono: 'lightbulb' },
        { id: 'nube', nombre: 'Computación En La Nube', desc: 'Aprende a utilizar y gestionar servicios y plataformas en la nube.', icono: 'cloud' }
    ];

    const tareas = [
        { id: 'inscripcion', texto: 'Solicitar información para inscribirme' },
        { id: 'dudas', texto: 'Preguntar dudas sobre el temario' },
        { id: 'requisitos', texto: 'Consultar requisitos de cursada' },
        { id: 'proyecto', texto: 'Pedir ideas para un proyecto final' }
    ];

    // --- LÓGICA PARA LA PÁGINA PRINCIPAL (index.html) ---
    const listaCursosContainer = document.getElementById('lista-cursos');
    if (listaCursosContainer) {
        cursos.forEach(curso => {
            const card = document.createElement('div');
            card.className = 'curso-card';
            card.innerHTML = `
                <div class="curso-icon"><i class="fas fa-${curso.icono}"></i></div>
                <h3>${curso.nombre}</h3>
                <p>${curso.desc}</p>
            `;
            listaCursosContainer.appendChild(card);
        });
    }

    // --- LÓGICA PARA EL SLIDER DE TESTIMONIOS (CON BOTONES INTELIGENTES) ---
    var nextButton = document.querySelector('.testimonios-slider-container .next-btn');
    var prevButton = document.querySelector('.testimonios-slider-container .prev-btn');
    var testimoniosGrid = document.querySelector('.testimonios-slider-container .testimonios-grid');

    if (nextButton && prevButton && testimoniosGrid) {
        function checkSliderButtons() {
            const scrollLeft = testimoniosGrid.scrollLeft;
            const maxScroll = testimoniosGrid.scrollWidth - testimoniosGrid.clientWidth;

            // Ocultar/mostrar botón de retroceder
            prevButton.style.display = (scrollLeft > 0) ? 'flex' : 'none';

            // Ocultar/mostrar botón de avanzar (con umbral de 1px para evitar errores de redondeo)
            nextButton.style.display = (scrollLeft < maxScroll - 1) ? 'flex' : 'none';
        }

        nextButton.onclick = function() {
            testimoniosGrid.scrollLeft += 325;
            checkSliderButtons();
        };

        prevButton.onclick = function() {
            testimoniosGrid.scrollLeft -= 325;
            checkSliderButtons();
        };

        // Comprobar el estado de los botones al cargar la página y si se redimensiona
        window.addEventListener('load', checkSliderButtons);
        window.addEventListener('resize', checkSliderButtons);
        
        // Comprobación inicial en caso de que el contenido sea menor que el contenedor
        checkSliderButtons();
    }

    // --- LÓGICA PARA LA PÁGINA DEL GENERADOR (generador.html) ---
    const cursoSelect = document.getElementById('curso-select');
    const tareaSelect = document.getElementById('tarea-select');
    const resultadoContainer = document.getElementById('resultado');
    const promptGeneradoTextarea = document.getElementById('prompt-generado');
    const copiarBtn = document.getElementById('copiar-btn');

    if (cursoSelect && tareaSelect && copiarBtn) {
        // Cargar cursos en el select
        cursos.forEach(curso => {
            const option = document.createElement('option');
            option.value = curso.id;
            option.textContent = curso.nombre;
            cursoSelect.appendChild(option);
        });

        // Cargar tareas en el select
        tareas.forEach(tarea => {
            const option = document.createElement('option');
            option.value = tarea.id;
            option.textContent = tarea.texto;
            tareaSelect.appendChild(option);
        });

        // Generar el prompt personalizado
        function generarPrompt() {
            const cursoId = cursoSelect.value;
            const tareaId = tareaSelect.value;

            if (!cursoId || !tareaId) {
                resultadoContainer.style.display = 'none';
                return;
            }

            const curso = cursos.find(c => c.id === cursoId);
            const tarea = tareas.find(t => t.id === tareaId);
            let prompt = '';

            // Lógica de generación de prompts
            switch (tarea.id) {
                case 'inscripcion':
                    prompt = `Hola, mi nombre es [TU NOMBRE] y estoy muy interesado/a en el curso de "${curso.nombre}".\n\nMe gustaría recibir información detallada sobre el proceso de inscripción, fechas de inicio, aranceles y cualquier otro dato relevante.\n\nQuedo a la espera de su respuesta.\n\nSaludos cordiales.`;
                    break;
                case 'dudas':
                    prompt = `Estimados, estoy evaluando inscribirme en el curso de "${curso.nombre}" y tengo algunas dudas sobre el temario.\n\nEspecíficamente, me gustaría saber más sobre [MENCIONA UN TEMA ESPECÍFICO, EJ: 'el módulo de SEO' o 'las prácticas con bases de datos']. ¿Podrían darme más detalles sobre la profundidad con que se tratan estos temas?\n\nMuchas gracias.`;
                    break;
                case 'requisitos':
                    prompt = `Buenos días. Quería consultar sobre los requisitos para la cursada de "${curso.nombre}".\n\n¿Se necesita algún conocimiento previo o software específico para poder seguir las clases adecuadamente?\n\nAgradezco de antemano la información.`;
                    break;
                case 'proyecto':
                    prompt = `Hola, soy alumno/a del curso de "${curso.nombre}".\n\nEstoy empezando a pensar en mi proyecto final y me gustaría usar IA para generar algunas ideas innovadoras. Mi área de interés es [DESCRIBE TU ÁREA DE INTERÉS, EJ: 'el comercio electrónico para pequeños productores' o 'una aplicación para gestión de tareas personales'].\n\n¿Podrían darme 3 ideas de proyectos que combinen los temas del curso con mi área de interés?`;
                    break;
            }

            promptGeneradoTextarea.value = prompt;
            resultadoContainer.style.display = 'flex';
        }

        // Copiar texto al portapapeles
        function copiarPrompt() {
            promptGeneradoTextarea.select();
            document.execCommand('copy');
            alert('¡Prompt copiado al portapapeles!');
        }

        // --- INICIALIZACIÓN Y EVENTOS ---
        cursoSelect.addEventListener('change', generarPrompt);
        tareaSelect.addEventListener('change', generarPrompt);
        copiarBtn.addEventListener('click', copiarPrompt);
    }
});
