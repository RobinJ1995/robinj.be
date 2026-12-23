// Newest first. Dates are YYYY-MM; descriptions are Markdown (see src/markdown.js).
const CODERDOJO_INTRO = {
	en: `Guiding children between the ages of 7 and 18 years old in learning basic programming
		principles in a playful environment.`,
	nl: `Kinderen van 7 tot 18 jaar begeleiden bij het leren van de basisprincipes van
		programmeren, in een speelse omgeving.`,
};

export default [
	{
		title: 'Mentor',
		org: 'Teen-Turn',
		logo: '/img/experience/teen-turn.webp',
		location: {en: 'Dublin, Ireland', nl: 'Dublin, Ierland'},
		start: '2019-09',
		end: '2019-12',
		description: {
			en: `Teen-Turn aims to provide teen girls the opportunity to gain hands-on technology
				experience so that they can visualise themselves in those kinds of careers and
				therefore make third level course choices accordingly.

				Winner *EU Digital Impact Organisation of the Year*`,
			nl: `Teen-Turn wil tienermeisjes de kans geven om praktische ervaring met technologie op te
				doen, zodat ze zichzelf in zulke loopbanen kunnen voorstellen en hun studiekeuze voor het
				hoger onderwijs daarop kunnen afstemmen.

				Winnaar *EU Digital Impact Organisation of the Year*`,
		},
	},
	{
		title: 'Mentor',
		org: 'CoderDojo Letterkenny',
		logo: '/img/experience/coderdojo.webp',
		location: {en: 'Letterkenny, Ireland', nl: 'Letterkenny, Ierland'},
		start: '2015-09',
		end: '2016-02',
		description: {
			en: `${CODERDOJO_INTRO.en}

				This CoderDojo mainly focused on teaching kids basic programming logic with
				Scratch.`,
			nl: `${CODERDOJO_INTRO.nl}

				Deze CoderDojo legde vooral de nadruk op het aanleren van basislogica van programmeren
				met Scratch.`,
		},
	},
	{
		title: 'Coach',
		org: 'CoderDojo Belgium',
		logo: '/img/experience/coderdojo.webp',
		location: {en: 'Geel, Belgium', nl: 'Geel, België'},
		start: '2015-01',
		end: '2016-06',
		description: {
			en: `${CODERDOJO_INTRO.en}

				The CoderDojo for which I volunteered offered a multitude of trajectories for the
				kids to follow, including Scratch, Python, Arduino, HTML/CSS and C#.`,
			nl: `${CODERDOJO_INTRO.nl}

				De CoderDojo waar ik vrijwilliger was, bood de kinderen verschillende trajecten aan,
				waaronder Scratch, Python, Arduino, HTML/CSS en C#.`,
		},
	},
	{
		title: {en: 'System Administrator & Developer', nl: 'Systeembeheerder & ontwikkelaar'},
		org: 'Student Information Network (SIN)',
		logo: '/img/experience/sin.webp',
		location: {en: 'Geel, Belgium', nl: 'Geel, België'},
		start: '2013-09',
		end: '2016-08',
		description: {
			en: `Volunteering as a system administrator and web developer for a student organisation
				offering web hosting, tech support, and other web services (including cloud storage)
				to students of the college.

				Because of my volunteering I learnt a lot about Linux system administration and
				virtualisation as well as gained more experience in PHP development and integration
				with other services.`,
			nl: `Vrijwilliger als systeembeheerder en webontwikkelaar voor een studentenorganisatie die
				webhosting, technische ondersteuning en andere webdiensten (waaronder cloudopslag)
				aanbood aan de studenten van de hogeschool.

				Dankzij dit vrijwilligerswerk leerde ik veel over Linux-systeembeheer en virtualisatie,
				en deed ik meer ervaring op met PHP-ontwikkeling en integratie met andere diensten.`,
		},
	},
];
