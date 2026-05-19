const contenido = document.getElementById("contenido");


function mostrarInicio() {
    contenido.innerHTML = `
        <div class="banner-inicio">
            <img src="banner.jpg" alt="Banner principal">
        </div>

        <div class="card">
            <h2>Bienvenido</h2>
            <p>Selecciona un servicio del menú para ver todos los detalles, beneficios y cuidados especiales ofrecidos.</p>

            <img src="hogardeancianos.jpg" alt="Imagen de inicio" style="
                width: 100%;
                margin-top: 20px;
                border-radius: 15px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            ">
        </div>
    `;
}

// INFORMACIÓN DETALLADA DE SERVICIOS
function mostrarServicio(tipo) {
    let data = {
        salud: {
            titulo: "Salud",
            imagen: "salud.jpg",
            descripcion: `
                Servicio enfocado en el bienestar físico, atención médica preventiva
                y control de enfermedades crónicas.
            `,
            beneficios: [
                "Control de medicamentos",
                "Chequeos médicos regulares",
                "Monitoreo de signos vitales",
                "Atención en emergencias menores",
                "Prevención y control de enfermedades"
            ]
        },

        recreacion: {
            titulo: "Recreación",
            imagen: "recreación.jpeg",
            descripcion: `
                Actividades diseñadas para estimular la movilidad, creatividad y
                bienestar emocional de las personas adultas mayores.
            `,
            beneficios: [
                "Juegos de memoria",
                "Arte, música y manualidades",
                "Actividades al aire libre",
                "Cine y eventos sociales",
                "Ejercicios físicos suaves"
            ]
        },

        rehabilitacion: {
            titulo: "Rehabilitación",
            imagen: "rehabilitación.webp",
            descripcion: `
                Apoyo profesional para mejorar la movilidad, fuerza, equilibrio y
                recuperación tras lesiones o procesos quirúrgicos.
            `,
            beneficios: [
                "Fisioterapia personalizada",
                "Ejercicios de movilidad guiados",
                "Terapia ocupacional",
                "Evaluación periódica del progreso",
                "Programas de fortalecimiento"
            ]
        },

        seguridad: {
            titulo: "Seguridad",
            imagen: "seguridad.jpg",
            descripcion: `
                Medidas y supervisión constante para garantizar un entorno seguro,
                libre de riesgos y adaptado a las necesidades del adulto mayor.
            `,
            beneficios: [
                "Supervisión 24/7",
                "Ambientes adaptados",
                "Prevención de caídas",
                "Control de accesos",
                "Acompañamiento en actividades diarias"
            ]
        },

        atencion: {
            titulo: "Atención Emocional",
            imagen: "atencion.webp",
            descripcion: `
                Brindamos apoyo emocional y psicológico para mejorar el estado de ánimo,
                reducir la ansiedad y promover la estabilidad mental.
            `,
            beneficios: [
                "Acompañamiento afectivo",
                "Charlas individuales",
                "Terapias grupales",
                "Manejo del estrés",
                "Actividades de integración"
            ]
        },

        nutricion: {
            titulo: "Nutrición",
            imagen: "nutricion.jpg",
            descripcion: `
                Alimentación saludable y adaptada a las necesidades médicas,
                físicas y emocionales de cada persona.
            `,
            beneficios: [
                "Planes alimenticios personalizados",
                "Supervisión nutricional",
                "Comidas frescas y balanceadas",
                "Control de alergias y dietas especiales",
                "Educación nutricional"
            ]
        }
    };

    const s = data[tipo];

    contenido.innerHTML = `
        <div class="card">
            <img src="${s.imagen}" alt="${s.titulo}">
            <h2>${s.titulo}</h2>
            <p>${s.descripcion}</p>

            <h3>Beneficios:</h3>
            <ul class="beneficios">
                ${s.beneficios.map(b => `<li>${b}</li>`).join("")}
            </ul>
        </div>
    `;
}

// CONTACTO
function mostrarContacto() {
    contenido.innerHTML = `
        <div class="card">
            <h2>Contacto</h2>
            <p>Teléfono: 8888-8888</p>
            <p>Correo: contacto@hogarcanas.com</p>
        </div>
    `;
}

// Mostrar inicio al cargar
mostrarInicio();