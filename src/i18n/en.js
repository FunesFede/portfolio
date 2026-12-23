export default {
	meta: {
		description: "Fede, Information Systems Engineering student. Personal portfolio and projects.",
	},
	skipLink: "Skip to content",
	language: "Language",
	nav: { inicio: "Home", proyectos: "Projects", habilidades: "Skills", contacto: "Contact" },
	header: {
		home: "Fede, go to top",
		mainNav: "Main navigation",
		mobileNav: "Mobile navigation",
		openMenu: "Open menu",
		closeMenu: "Close menu",
	},
	// El CV solo existe en español. Cuando haya uno en inglés, sacar la aclaración.
	cv: { download: "Download CV", downloadFull: "Download CV (in Spanish)" },
	hero: {
		kicker: "Deep in code",
		greeting: "Hi, I’m",
		intro: "I study Information Systems Engineering. Curious as a seal, meticulous as an engineer.",
		about: "I build things I enjoy and tools that make other people’s lives easier.",
		contact: "Let’s talk",
		photoAlt: "Portrait of Fede",
	},
	projects: {
		title: "Projects",
		tags: "Technologies",
		view: "View",
		items: {
			"carrera-tracker": {
				description:
					"Web app and PWA to keep track of your university degree: curriculum, prerequisites, schedules, statistics and class reviews. It started at UTN FRC for myself and a few friends, and now has more than 500 registered users.",
				year: "2025–present",
			},
		},
	},
	skills: {
		title: "Technologies",
		kicker: "Diving gear",
		groups: { lenguajes: "Languages", web: "Web", backend: "Backend and data", herramientas: "Tools" },
	},
	education: {
		title: "Education",
		kicker: "Learned on my own and thanks to university",
		areas: {
			programacion: {
				title: "Programming",
				phrase: "Thinking the problem through before writing the first line.",
				skills: ["Algorithms and data structures", "Paradigms: object-oriented, functional and logic", "Formal languages and compilers"],
			},
			datos: {
				title: "Data and models",
				phrase: "Organizing information and drawing conclusions from it.",
				skills: ["Relational modeling and SQL", "Non-relational models (MongoDB and Firestore)"],
			},
			infraestructura: {
				title: "Systems and infrastructure",
				phrase: "Understanding what happens beneath the code.",
				skills: ["DevOps", "CI/CD"],
			},
			software: {
				title: "Software engineering",
				phrase: "Designing systems that can be maintained and grow.",
				skills: ["Requirements engineering: elicitation, use cases and user stories", "Systems analysis and design", "Design patterns"],
			},
			modelado: {
				title: "Modeling and methodologies",
				phrase: "Drawing the system before building it, and working as a team.",
				skills: ["UML: class, use case, sequence and activity diagrams", "Entity-relationship model", "Agile methodologies: Scrum and Kanban"],
			},
		},
	},
	degree: { title: "Information Systems Engineering", year: "4th", yearLabel: "year" },
	contact: {
		kicker: "Let’s talk as a team",
		title: "Contact",
		text: "Got an idea, a project or a question? Send me an email and I’ll get back to you when I come up for air.",
		social: "Social links and CV",
	},
	footer: {
		quote: "“If I were a seal, I wouldn’t be writing this. I wish I were a seal.”",
		nav: "Footer links",
	},
};
