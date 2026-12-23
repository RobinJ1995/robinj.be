// Newest first. Dates are YYYY-MM, with no end for a job that's still going;
// descriptions are Markdown (see src/markdown.js).
export default [
	{
		title: 'Senior Software Engineer',
		company: 'Beeline',
		logo: '/img/experience/beeline.webp',
		type: {en: 'Full-time', nl: 'Fulltime'},
		location: {en: 'Dublin, Ireland (Remote)', nl: 'Dublin, Ierland (op afstand)'},
		start: '2024-09',
		end: '2026-09',
		description: {
			en: `Work on Beeline Professional, the Extended Workforce Platform, with my specific area of
				involvement being the ABAC (Attribute-Based Access Control) solution.

				Took ownership of the in-house ABAC+ReBAC authorisation system; specified and
				implemented several proposals to simplify system internals as well as improve user
				self-service for security policies.`,
			nl: `Werk aan Beeline Professional, het Extended Workforce Platform, met als specifiek
				aandachtsgebied de ABAC-oplossing (Attribute-Based Access Control).

				Ik nam het eigen ABAC+ReBAC-autorisatiesysteem onder mijn hoede; ik specificeerde en
				implementeerde verschillende voorstellen om de interne werking van het systeem te
				vereenvoudigen en de selfservice voor beveiligingsbeleid voor gebruikers te verbeteren.`,
		},
		tech: ['Kotlin', 'Java', 'Kubernetes', 'Spring Boot', 'ABAC'],
	},
	{
		title: 'Senior Software Engineer',
		company: 'Rapid7',
		logo: '/img/experience/rapid7.webp',
		type: {en: 'Full-time', nl: 'Fulltime'},
		location: {en: 'Dublin, Ireland (Remote)', nl: 'Dublin, Ierland (op afstand)'},
		start: '2022-02',
		end: '2023-10',
		description: {
			en: `As an extension of my experience as a *Software Engineer II* working for Rapid7
				(see below), during my role as a Senior Software Engineer I have taken on the role of
				team lead and Scrum Master on the sprint team responsible for account management, RBAC
				and Platform integration within the company.

				One of the big projects that I have taken on during my time in this role is for a
				new authentication service. As the lead of this project, my responsibilities include
				the spec, design, and leading the implementation of this service, discussing with and
				obtaining buy-in from stakeholders, and splitting the work up into highly parallelisable
				tasks for the team to work on with clearly defined feature milestones for the project.`,
			nl: `In het verlengde van mijn ervaring als *Software Engineer II* bij Rapid7 (zie
				hieronder) vervulde ik als Senior Software Engineer de rol van teamlead en Scrum Master
				van het sprintteam dat binnen het bedrijf verantwoordelijk was voor accountbeheer, RBAC
				en platformintegratie.

				Een van de grote projecten die ik in deze rol op mij nam, was een nieuwe
				authenticatiedienst. Als lead van dit project was ik verantwoordelijk voor de
				specificatie, het ontwerp en het aansturen van de implementatie van deze dienst, het
				overleg met en het verkrijgen van draagvlak bij stakeholders, en het opsplitsen van het
				werk in sterk paralleliseerbare taken voor het team, met duidelijk afgebakende
				feature-mijlpalen voor het project.`,
		},
		tech: ['Java', 'Python', 'Docker', 'Vert.x', 'Cassandra'],
	},
	{
		title: 'Software Engineer II',
		company: 'Rapid7',
		logo: '/img/experience/rapid7.webp',
		type: {en: 'Full-time', nl: 'Fulltime'},
		location: {en: 'Dublin, Ireland', nl: 'Dublin, Ierland'},
		start: '2017-07',
		end: '2022-02',
		description: {
			en: `During my time at Rapid7, I have worked extensive on the company's log search
				product (InsightOps), including the log search engine, alerting, REST APIs and
				integrations with several AWS services.

				My biggest project during my role as an Software Engineer II has been the development
				of an RBAC (Role-Based Access Control) Platform service. I was heavily involved in this
				project from the initial design and implementation stages all the way through to customer
				migrations, over a period of 3 years, with leadership and ownership over the project being
				transfered over to me one year into the project. Aside from the technical challenges,
				this involved coordination across teams and offices to align integration with
				and migration to this new service.

				I have also led the design and implementation of the product's AWS CloudTrail
				integration, and successfully launched the service for customers.

				During my time at Rapid7 I have also been extensively involved in:

				- Development of functionality, fixing of issues, and the handling of third-party pull requests on Github on the company's ingestion libraries. These libraries allow customers to send their log data into the log search engine, and are written in a variety of languages including Java, Python, Javascript, Ruby, PHP and C#.
				- Automation of developer workflows and migration of problematic acceptance testing and build setups to a Docker container-based approach.

				Using mostly Java and Python, employing TDD/BDD development practices.`,
			nl: `Bij Rapid7 werkte ik uitgebreid aan het logzoekproduct van het bedrijf (InsightOps),
				waaronder de logzoekmachine, alerting, REST-API's en integraties met verschillende
				AWS-diensten.

				Mijn grootste project als Software Engineer II was de ontwikkeling van een
				RBAC-platformdienst (Role-Based Access Control). Ik was nauw betrokken bij dit project,
				van de eerste ontwerp- en implementatiefases tot en met de migratie van klanten, over een
				periode van 3 jaar; een jaar na de start werden de leiding en het eigenaarschap van het
				project aan mij overgedragen. Naast de technische uitdagingen kwam hier ook coördinatie
				over teams en kantoren heen bij kijken, om de integratie met en de migratie naar deze
				nieuwe dienst op elkaar af te stemmen.

				Daarnaast leidde ik het ontwerp en de implementatie van de AWS CloudTrail-integratie van
				het product, en lanceerde ik die dienst met succes voor klanten.

				Bij Rapid7 was ik ook uitgebreid betrokken bij:

				- De ontwikkeling van functionaliteit, het oplossen van problemen en de afhandeling van pull requests van derden op GitHub voor de ingestiebibliotheken van het bedrijf. Met die bibliotheken sturen klanten hun loggegevens naar de logzoekmachine; ze zijn geschreven in uiteenlopende talen, waaronder Java, Python, JavaScript, Ruby, PHP en C#.
				- De automatisering van ontwikkelworkflows en de migratie van problematische acceptatietest- en build-opstellingen naar een aanpak op basis van Docker-containers.

				Voornamelijk in Java en Python, volgens TDD/BDD-ontwikkelpraktijken.`,
		},
		tech: ['Java', 'Python', 'Docker', 'Vert.x', 'Dropwizard', 'Cassandra'],
	},
	{
		title: 'PHP Developer & Sysadmin',
		company: 'Webtown',
		logo: '/img/experience/webtown.webp',
		type: {en: 'Full-time', nl: 'Fulltime'},
		location: {en: 'Letterkenny, Ireland', nl: 'Letterkenny, Ierland'},
		start: '2016-09',
		end: '2017-07',
		description: {
			en: `Development of a custom-built management and monitoring solution used to perform
				common maintenance tasks on and monitor the health and performance of 300+ customer
				websites which were each built with a variety of different CMS' and frameworks, and
				development of plugins for each of the used CMS' and frameworks to report back to
				and allow management by the central management and monitoring system in a secure
				manner.

				Other responsibilities included:

				- Development of custom CMS functionality, either as a custom-built solution or as a set of plugins for existing CMS' such as Wordpress and WooCommerce
				- Developing functionality for and fixing issues with the company's pre-existing classified ads system, which was built with the CodeIgniter PHP framework
				- Search engine optimisation (SEO) on customers' websites
				- Setup and maintenance of several different Linux servers running Debian, Ubuntu Server and CentOS. Most of these servers were running a standard LAMP (Linux + Apache + MariaDB + PHP) stack, with others running custom-built applications, internal tooling, and e-mail services.`,
			nl: `Ontwikkeling van een op maat gebouwde beheer- en monitoringoplossing om veelvoorkomende
				onderhoudstaken uit te voeren op 300+ klantwebsites en hun gezondheid en prestaties te
				bewaken. Die websites waren elk gebouwd met uiteenlopende CMS'en en frameworks, dus
				ontwikkelde ik voor elk van die CMS'en en frameworks ook plug-ins die op een veilige
				manier rapporteren aan, en beheer toelaten door, het centrale beheer- en
				monitoringsysteem.

				Andere verantwoordelijkheden:

				- Ontwikkeling van maatwerkfunctionaliteit voor CMS'en, als volledig eigen oplossing of als set plug-ins voor bestaande CMS'en zoals WordPress en WooCommerce
				- Ontwikkeling van functionaliteit voor, en het oplossen van problemen met, het bestaande advertentiesysteem van het bedrijf, gebouwd met het PHP-framework CodeIgniter
				- Zoekmachineoptimalisatie (SEO) op websites van klanten
				- Opzet en onderhoud van verschillende Linux-servers met Debian, Ubuntu Server en CentOS. De meeste van die servers draaiden een standaard LAMP-stack (Linux + Apache + MariaDB + PHP); andere draaiden op maat gebouwde applicaties, interne tooling en e-maildiensten.`,
		},
		tech: ['PHP', 'Laravel', 'WordPress', 'WooCommerce', 'CodeIgniter', 'MariaDB', 'Debian', 'CentOS'],
	},
	{
		title: 'Node.js Developer',
		company: 'CloudRanger',
		logo: '/img/experience/cloudranger.webp',
		type: {en: 'Full-time, college internship', nl: 'Fulltime, stage tijdens de opleiding'},
		location: {en: 'Letterkenny, Ireland', nl: 'Letterkenny, Ierland'},
		start: '2016-03',
		end: '2017-06',
		description: {
			en: `Development of an API service using Node.js, Express, and DynamoDB as the database.
				This API was consumed by an AngularJS frontend as well as a Scala agent responsible
				for interfacing with external services and hardware devices, and (aside from the
				database) used Amazon S3 as a storage backend.

				CloudRanger later got acquired by Druva.`,
			nl: `Ontwikkeling van een API-dienst met Node.js, Express en DynamoDB als database. Die API
				werd gebruikt door een AngularJS-frontend en door een Scala-agent die verantwoordelijk was
				voor de koppeling met externe diensten en hardwareapparaten, en gebruikte (naast de database)
				Amazon S3 als opslag-backend.

				CloudRanger werd later overgenomen door Druva.`,
		},
		tech: ['Node.js', 'Express.js', 'DynamoDB'],
	},
	{
		title: 'Web Developer',
		company: 'Heuvel-Folie-Serres',
		logo: '/img/experience/heuvel-folie-serres.webp',
		type: {en: 'Part-time, during high school & college', nl: 'Parttime, tijdens de middelbare school & de hogeschool'},
		location: {en: 'Sint-Lenaarts, Belgium', nl: 'Sint-Lenaarts, België'},
		start: '2010-08',
		end: '2015-12',
		description: {
			en: `Development of several websites for the company, with custom-built CMS systems where
				needed.

				Functionality includes ability for employees of the company to manage websites’
				contents including uploading pictures, after which pictures will be processed by
				the CMS (resize, compress, apply watermark, …).

				Every website functions as a standalone web application, but limited (as desired)
				integration between websites was implemented.

				This was my part-time job throughout my high school and college education.`,
			nl: `Ontwikkeling van verschillende websites voor het bedrijf, met op maat gebouwde
				CMS-systemen waar nodig.

				Medewerkers van het bedrijf kunnen onder meer de inhoud van de websites beheren en
				foto's uploaden, die het CMS daarna verwerkt (verkleinen, comprimeren, watermerk
				toevoegen, …).

				Elke website werkt als een op zichzelf staande webapplicatie, maar waar gewenst is
				een beperkte integratie tussen de websites gerealiseerd.

				Dit was mijn bijbaan tijdens de middelbare school en de hogeschool.`,
		},
		tech: ['PHP', 'Laravel', 'MariaDB'],
	},
];
