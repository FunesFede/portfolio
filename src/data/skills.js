// Los nombres, frases y habilidades están en src/i18n (`skills.groups` y `education.areas`), por `id`.
export const TECNOLOGIAS = [
	{ id: "lenguajes", items: ["JavaScript", "TypeScript", "Python", "Java", "SQL"] },
	{ id: "web", items: ["React", "Vite", "Tailwind CSS", "HTML", "CSS", "shadcn/ui"] },
	{ id: "backend", items: ["Node.js", "Firebase", "Microsoft SQL Server", "MongoDB"] },
	{ id: "herramientas", items: ["Git", "GitHub", "Linux", "Docker"] },
];

// Áreas de las materias obligatorias de 1.º a 4.º año (plan de Sistemas, UTN FRC).
// `materias` no se muestra por ahora.
export const FORMACION = [
	{
		id: "programacion",
		materias: ["Algoritmos y Estructuras de Datos", "Paradigmas de Programación", "Sintaxis y Semántica de los Lenguajes", "Desarrollo de Aplicaciones con Objetos"],
	},
	{
		id: "datos",
		materias: ["Bases de Datos", "Investigación Operativa"],
	},
	{
		id: "infraestructura",
		materias: ["Sistemas Operativos", "Redes de Datos", "Comunicación de Datos", "Arquitectura de Computadoras"],
	},
	{
		id: "software",
		materias: [
			"Análisis de Sistemas de Información",
			"Diseño de Sistemas de Información",
			"Arquitectura de Software",
			"Backend de Aplicaciones",
			"Ingeniería y Calidad de Software",
			"Seguridad en el Desarrollo de Software",
			"Experiencia e Interfaces de Usuario",
		],
	},
	{
		id: "modelado",
		materias: ["Análisis de Sistemas de Información", "Diseño de Sistemas de Información", "Bases de Datos", "Ingeniería y Calidad de Software"],
	},
];
