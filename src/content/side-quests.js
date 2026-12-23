// Descriptions are Markdown (see src/markdown.js); text that differs per language is {en, nl}.
export default [
	{
		name: 'Verzoekjes.Online',
		tagline: {en: 'Song request app for DJs.', nl: "Verzoekjesapp voor dj's."},
		url: 'verzoekjes.online',
		logo: '/img/project/verzoekjes.webp',
		description: {
			en: `Started out as a quick React frontend managing some JSON files in an S3 bucket and a
				command line script to scan the DJ's music library. Over the years it turned into a
				full-fledged microservice architecture with desktop clients that integrate with common
				DJ software.

				The project consists of:

				- React + TypeScript frontend
				- Node.js API server, on MariaDB
				- WebSocket server, fed through Redis Pub/Sub
				- C# desktop client, on .NET + Avalonia
				- behave + Playwright end-to-end tests that bring up the whole stack`,
			nl: `Begon als een snelle React-frontend die wat JSON-bestanden in een S3-bucket beheerde,
				plus een commandlinescript om de muziekbibliotheek van de dj te scannen. Door de jaren
				heen groeide het uit tot een volwaardige microservicearchitectuur met desktopclients die
				integreren met gangbare dj-software.

				Het project bestaat uit:

				- React + TypeScript-frontend
				- Node.js-API-server, op MariaDB
				- WebSocket-server, gevoed via Redis Pub/Sub
				- C#-desktopclient, op .NET + Avalonia
				- End-to-endtests met behave + Playwright die de volledige stack opstarten`,
		},
		tech: ['React', 'TypeScript', 'Node.js', 'MariaDB', 'Redis', 'C#', '.NET', 'Avalonia', 'Docker', 'Kubernetes'],
		integrations: ['VirtualDJ', 'Mixxx', 'Spotify'],
	},
	{
		name: 'Sprint Retrospective',
		tagline: {en: 'Real-time sprint retrospective tool.', nl: 'Realtime tool voor sprintretrospectives.'},
		url: 'sprintretro.app',
		logo: '/img/project/sprintretrospective.webp',
		description: {
			en: `One of those projects that started out as a throwaway experiment to play with some
				different technologies, and happened to turn into something useful.

				*"How do these new React Hooks work?"* turned into *"Let's hook this up to an
				API and a database... I wonder what MongoDB is like?"* and quickly became a full
				Kubernetes cluster with each component of the application running in Docker containers
				that are auto-scaling and load balanced across several Kubernetes nodes.

				The project currently consists of:

				- React frontend
				- Node.js API server
				- Node.js websocket server
				- MongoDB, as the database
				- Redis, for storage of temporary data such as active participants, and real-time streaming of activity on a retrospective through the use of Redis Pub/Sub`,
			nl: `Een van die projecten die begonnen als wegwerpexperiment om met wat andere
				technologieën te spelen, en toevallig uitgroeiden tot iets nuttigs.

				*"Hoe werken die nieuwe React Hooks?"* werd *"Laten we dit aan een API en een database
				hangen... Hoe zou MongoDB zijn?"* en werd al snel een volledige Kubernetes-cluster
				waarin elk onderdeel van de applicatie in Docker-containers draait die automatisch
				schalen en via load balancing over verschillende Kubernetes-nodes verdeeld worden.

				Het project bestaat momenteel uit:

				- React-frontend
				- Node.js-API-server
				- Node.js-websocketserver
				- MongoDB, als database
				- Redis, voor de opslag van tijdelijke gegevens zoals actieve deelnemers, en het realtime streamen van de activiteit op een retrospective via Redis Pub/Sub`,
		},
		tech: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Redis', 'Docker', 'Kubernetes'],
	},
	{
		name: 'DistroHopper',
		tagline: {
			en: 'Linux desktop-themed Android home screen replacement.',
			nl: 'Android-startscherm in de stijl van een Linux-desktop.',
		},
		url: 'play.google.com/store/apps/details?id=be.robinj.distrohopper',
		logo: '/img/project/distrohopper.webp',
		description: {
			en: `Custom home screen replacement for Android with themes resembling various Linux
				distributions as well as a search feature with support for several (internal and
				external) search sources.

				This is a spare-time project I started when I was in high school, which I am still
				working on based on feedback users leave on the Google Play Store, or on the Github
				repository. The codebase has however seen a couple of rewrites in the meantime.`,
			nl: `Vervanger voor het startscherm van Android, met thema's die verschillende
				Linuxdistributies nabootsen en een zoekfunctie die verschillende (interne en externe)
				zoekbronnen ondersteunt.

				Dit is een hobbyproject waar ik op de middelbare school aan begonnen ben en waar ik nog altijd
				aan werk, op basis van feedback die gebruikers achterlaten in de Google Play Store of op
				de GitHub-repository. De codebase is intussen wel een paar keer herschreven.`,
		},
		tech: ['Java', 'Kotlin', 'Android SDK'],
	},
	{
		name: 'SINControl',
		tagline: {
			en: 'Control panel for Debian-based webhosting services, built for student organisation.',
			nl: 'Controlepaneel voor webhostingdiensten op Debian, gebouwd voor een studentenorganisatie.',
		},
		url: 'github.com/RobinJ1995/penguinControl',
		logo: '/img/project/sincontrol.svg',
		description: {
			en: `Control panel for both users and administrators of a Debian server.

				Ability to manage system users, Apache vHosts, FTP-accounts, e-mail addresses and
				forwards, run system maintenance tasks, …

				This was built during my time volunteering for the Student Information Network (SIN)
				organisation at Thomas More University of Applied Sciences.`,
			nl: `Controlepaneel voor zowel gebruikers als beheerders van een Debian-server.

				Beheer van systeemgebruikers, Apache-vhosts, FTP-accounts, e-mailadressen en
				doorstuuradressen, uitvoeren van systeemonderhoudstaken, …

				Gebouwd tijdens mijn tijd als vrijwilliger bij het Student Information Network (SIN)
				aan de Thomas More Hogeschool.`,
		},
		tech: ['PHP', 'Laravel', 'MariaDB'],
		integrations: ['Apache', 'ProFTPD', 'Postfix', 'MariaDB', 'Linux NSS', 'Gitlab', 'ownCloud', 'Cron'],
	},
];
