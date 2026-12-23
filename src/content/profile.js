import {ROBIN_AT_ROBINJ_DOT_BE} from '../constants';

// Text that differs per language is {en, nl}; see src/content/index.js.
export default {
	name: 'Robin Jacobs',
	tagline: {
		en: 'Developer & open-source enthusiast',
		nl: 'Developer & open-sourceliefhebber',
	},
	role: 'Senior Software Engineer',
	location: {
		en: 'Dublin, Ireland',
		nl: 'Dublin, Ierland',
	},
	email: ROBIN_AT_ROBINJ_DOT_BE,
	linkedin: 'linkedin.com/in/robin-jacobs',
	github: 'github.com/RobinJ1995',
	bio: [
		{
			en: 'Senior Software Engineer with a soft spot for distributed systems and platform services; designing the stuff that quietly powers everything else.',
			nl: 'Senior Software Engineer met een zwak voor gedistribueerde systemen en platformdiensten; ik ontwerp de dingen die in stilte al het andere draaiende houden.',
		},
		{
			en: 'I gravitate towards authorisation systems, distributed back-ends, and the hidden, gnarly bits of platform engineering. Outside of work I tinker with side-projects, geek out at open-source conferences, and keep a Kubernetes cluster alive in my flat for no especially good reason.',
			nl: 'Ik voel me aangetrokken tot autorisatiesystemen, gedistribueerde back-ends en de verborgen, weerbarstige kantjes van platform engineering. Naast mijn werk sleutel ik aan hobbyprojecten, ga ik helemaal los op open-sourceconferenties en houd ik in mijn appartement een Kubernetes-cluster in leven, zonder bijzonder goede reden.',
		},
	],
};
