export const siteMetadata = {
	name: 'Labhansh Chauhan',
	url: 'https://labhansh.me/',
	title: 'Labhansh Chauhan | Electrical Engineering Student at DTU',
	description:
		'Labhansh Chauhan is an Electrical Engineering undergraduate at Delhi Technological University exploring VLSI, digital design and embedded systems.',
	person: {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Labhansh Chauhan',
		url: 'https://labhansh.me',
		jobTitle: 'Electrical Engineering Student',
		affiliation: {
			'@type': 'EducationalOrganization',
			name: 'Delhi Technological University (DTU)',
		},
		sameAs: [
			'https://www.linkedin.com/in/labhansh-chauhan-a3312b1b7/',
			'https://github.com/Labhansh-08',
		],
		knowsAbout: [
			'VLSI',
			'Digital Design',
			'Embedded Systems',
			'Semiconductor Technology',
			'Microcontrollers',
		],
	},
	socialImage: '/og-image.png',
	socialImageAlt:
		'Labhansh Chauhan, an Electrical Engineering undergraduate at DTU, beside an abstract signal-path illustration.',
} as const;
