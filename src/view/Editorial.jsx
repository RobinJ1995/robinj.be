import React, {useRef, useEffect} from 'react';
import {PAGES} from '../constants';
import {useContent} from '../content';
import {parseMarkdown} from '../markdown';
import EmailAddress from '../component/EmailAddress';

// See the font tokens in App.scss: the font setting swaps them.
const MONO = 'var(--ed-mono)';
const SERIF = 'var(--ed-serif)';
// Room at the top for a bar lying over the page (the browser's, in _Desktop.scss).
const INSET_TOP = 'var(--ed-inset-top, 0px)';

const EditorialApp = ({page, onNavigate, onToggleView, print = false}) => {
	const {language} = useContent();
	const viewSource = <ViewSourceToggle page={page} onToggleView={onToggleView} />;
	const rootRef = useRef(null);
	const mainRef = useRef(null);

	// Inside a window <main> scrolls, or in a narrow one the whole page does: either
	// way a new page starts at its top.
	useEffect(() => {
		rootRef.current?.scrollTo?.(0, 0);
		mainRef.current?.scrollTo?.(0, 0);
	}, [page]);

	return (
		<div ref={rootRef} className="editorial" lang={language} data-localised={language} style={{
		background: 'var(--ed-bg)', color: 'var(--ed-text)',
		fontFamily: 'var(--ed-sans)',
		minHeight: '100%', width: '100%', display: 'flex',
		fontFeatureSettings: '"ss01", "cv01"',
	}}>
		<EdSidebar page={page} onNavigate={onNavigate} print={print} />
		<main ref={mainRef} className="ed-main" style={{flex: 1, padding: `calc(64px + ${INSET_TOP}) 80px 80px`, overflow: 'hidden', minWidth: 0}}>
			{page === 'cv' && <EdCV toggle={viewSource} />}
			{page === 'side-quests' && <EdProjects toggle={viewSource} />}
			{page === 'contact' && <EdContact toggle={viewSource} />}
			{page === 'whoami' && <EdWhoami toggle={viewSource} />}
			{page === '404' && <EdNotFound onNavigate={onNavigate} />}
		</main>
		</div>
	);
};

const MENU = Object.values(PAGES).filter(p => p.menu);
// Printed, the nav jumps to that page's section of the printout instead.
const printAnchor = name => `print-${name}`;

// Printed: every page in the menu, in its order, each one the website's own.
// _Desktop.scss leaves the avatar and name to the first.
export const EditorialPrint = ({onNavigate, onToggleView}) => MENU.map(p => (
	<div key={p.name} id={printAnchor(p.name)} className="ed-print-section">
		<EditorialApp page={p.name} onNavigate={onNavigate} onToggleView={onToggleView} print />
	</div>
));

const EdNav = ({page, onNavigate, print}) => {
	const {ui} = useContent();

	return (
		<nav className="ed-nav" style={{display: 'flex', flexDirection: 'column', gap: 2, marginTop: 4}}>
			{MENU.map(p => {
				const nums = {cv: '01', 'side-quests': '02', contact: '03'};
				const active = page === p.name;
				const title = ui.pageTitles[p.name] ?? p.title;
				return (
					<a key={p.name} href={print ? `#${printAnchor(p.name)}` : p.url} aria-label={title}
						aria-current={active ? 'page' : undefined}
						onClick={print ? undefined : e => onNavigate(p.name, e)}
						className="ed-nav-item"
						style={{
							textDecoration: 'none', textAlign: 'left', padding: '10px 0',
							display: 'flex', alignItems: 'baseline', gap: 14,
							color: active ? 'var(--ed-text)' : 'var(--ed-dim)',
							borderBottom: '1px solid var(--ed-rule)',
							fontSize: 16, letterSpacing: '-0.005em',
							transition: 'color .2s, padding .2s',
						}}>
						<span aria-hidden="true" style={{
							fontSize: 11, fontVariantNumeric: 'tabular-nums',
							color: active ? 'var(--ed-accent)' : 'var(--ed-dim)', fontFamily: MONO,
						}}>{nums[p.name]}</span>
						<span style={{fontWeight: active ? 600 : 400}}>{title}</span>
						{active && <span aria-hidden="true" className="ed-nav-marker" style={{
							marginLeft: 'auto', width: 16, height: 1, background: 'var(--ed-accent)', alignSelf: 'center',
						}} />}
					</a>
				);
			})}
		</nav>
	);
};

const EdSidebar = ({page, onNavigate, print}) => {
	const content = useContent();

	return (
		<aside className="ed-sidebar" style={{
			width: 320, flexShrink: 0, padding: `calc(56px + ${INSET_TOP}) 36px 40px`,
			borderRight: '1px solid var(--ed-rule)',
			position: 'sticky', top: 0, alignSelf: 'flex-start', height: '100vh',
			display: 'flex', flexDirection: 'column', gap: 28,
		}}>
			<div className="ed-profile" style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18}}>
				<div className="ed-avatar" style={{
					flexShrink: 0, width: 132, height: 132, borderRadius: '50%', overflow: 'hidden',
					boxShadow: '0 1px 0 var(--ed-faint), 0 10px 30px rgba(0,0,0,.18)',
					border: '1px solid var(--ed-rule)',
				}}>
					<img src="/img/me.webp" alt={content.name} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
				</div>
				<div>
					<div className="ed-name" style={{fontFamily: SERIF, fontSize: 30, lineHeight: 1.15, letterSpacing: '-0.01em', fontWeight: 500}}>
						{content.name}
					</div>
					<div style={{marginTop: 8, fontSize: 13, color: 'var(--ed-dim)', fontStyle: 'italic', fontFamily: SERIF}}>
						{content.tagline}
					</div>
				</div>
			</div>

			<EdNav page={page} onNavigate={onNavigate} print={print} />

			<div className="ed-sidebar-footer" style={{marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--ed-dim)'}}>
				<div className="ed-contact-link">✉ <EmailAddress>{content.email}</EmailAddress></div>
				<a className="ed-contact-link" href={`https://${content.linkedin}`} style={{color: 'inherit', textDecoration: 'none'}}>↗ {content.linkedin}</a>
				<a className="ed-contact-link" href={`https://${content.github}`} style={{color: 'inherit', textDecoration: 'none'}}>↗ {content.github}</a>
				<div style={{marginTop: 14, fontFamily: MONO, fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase'}}>
					{content.ui.basedIn} {content.location}
				</div>
			</div>
		</aside>
	);
};

const EdEyebrow = ({children, toggle = null}) => (
	<div className="hide-for-print" style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18}}>
		<div style={{
			fontFamily: MONO, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase',
			color: 'var(--ed-accent)',
		}}>{children}</div>
		{toggle}
	</div>
);

const ViewSourceToggle = ({page, onToggleView}) => {
	const {ui} = useContent();

	return (
		<a href={`/${page}/source`} onClick={onToggleView}
			title={ui.viewSource} aria-label={ui.viewSource} className="ed-source-toggle"
			style={{
				display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
				height: 22, padding: '0 10px', borderRadius: 999,
				border: '1px solid var(--ed-rule)', background: 'var(--ed-surface)',
				fontFamily: MONO, fontSize: 11, fontWeight: 600, lineHeight: 1,
				color: 'var(--ed-dim)', textDecoration: 'none',
			}}>&lt;/&gt;</a>
	);
};

const EdDisplay = ({children, size = 64, scale = null}) => (
	<h1 className="ed-display" style={{
		...(scale && {'--ed-display-scale': scale}),
		fontFamily: SERIF, fontWeight: 400, fontSize: size, lineHeight: 0.98,
		letterSpacing: '-0.02em', margin: 0, color: 'var(--ed-text)',
	}}>{children}</h1>
);

// Punctuation for a browser's reading view, which has the markup but not the styling:
// what's only spaced apart by CSS runs together there. Its aria-hidden parts are left out.
const Unstyled = ({children}) => <span className="ed-unstyled">{children}</span>;

// After the title in the markup, for the same reason; _Editorial.scss puts them before it.
const Dates = ({start, end, current = false, style}) => (
	<p className="ed-dates" style={{margin: 0, fontFamily: MONO, color: 'var(--ed-dim)', fontVariantNumeric: 'tabular-nums', ...style}}>
		<span>{start}</span>
		<Unstyled> – </Unstyled>
		<span aria-hidden="true" className="ed-dates-arrow" style={{color: current ? 'var(--ed-accent)' : 'var(--ed-dim)'}}>↓</span>
		<span>{end}</span>
	</p>
);

const SectionHead = ({title}) => (
	<h2 style={{display: 'flex', alignItems: 'baseline', gap: 14, margin: '0 0 18px', fontFamily: SERIF, fontSize: 26, fontWeight: 400, letterSpacing: '-0.01em'}}>
		{title}
		<span aria-hidden="true" style={{flex: 1, height: 1, background: 'var(--ed-rule)', marginLeft: 8}} />
	</h2>
);

const TechChips = ({tech, label = null}) => (
	<div style={{marginTop: 14}}>
		{label && <div style={{fontFamily: MONO, fontSize: 11, color: 'var(--ed-dim)', marginBottom: 6}}>{label}</div>}
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 6}}>
			{tech.map((t, i) => (
				<React.Fragment key={i}>
					{i > 0 && <Unstyled>, </Unstyled>}
					<span style={{
						fontSize: 11, padding: '3px 9px', background: 'var(--ed-accent-soft)', color: 'var(--ed-accent)',
						borderRadius: 999, fontFamily: MONO, letterSpacing: '0.01em',
					}}>{t}</span>
				</React.Fragment>
			))}
		</div>
	</div>
);

const EdWorkRow = ({item, last}) => (
	<div className="ed-work-row" style={{
		display: 'grid', gridTemplateColumns: '110px 64px 1fr', gap: '0 24px', padding: '22px 0',
		borderTop: '1px solid var(--ed-rule)',
		borderBottom: last ? '1px solid var(--ed-rule)' : 'none',
	}}>
		{item.logo && <div className="ed-work-logo" aria-hidden="true" style={{
			width: 56, height: 56, borderRadius: 10, overflow: 'hidden',
			background: 'var(--ed-surface)', border: '1px solid var(--ed-rule)',
			display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 8,
		}}>
			<img src={item.logo} alt="" style={{maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block'}} />
		</div>}
		<div className="ed-work-head">
			<div className="ed-work-title" style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap'}}>
				<h3 style={{margin: 0, fontFamily: SERIF, fontSize: 22, fontWeight: 400, lineHeight: 1.2}}>
					{item.title}
				</h3>
				<div style={{fontSize: 12, color: 'var(--ed-dim)'}}>{item.location}</div>
			</div>
			<div className="ed-work-company" style={{fontSize: 14, color: 'var(--ed-dim)', marginTop: 2, display: 'flex', gap: 10, alignItems: 'baseline'}}>
				<span style={{color: 'var(--ed-text)'}}>{item.company}</span>
				{item.type && <>
					<Unstyled> · </Unstyled>
					<span aria-hidden="true" style={{width: 3, height: 3, borderRadius: '50%', background: 'var(--ed-dim)'}} />
					<span>{item.type}</span>
				</>}
			</div>
		</div>
		<Dates start={item.start} end={item.end} current={item.current} style={{fontSize: 11.5, paddingTop: 4}} />
		<div className="ed-work-body">
			<Prose markdown={item.description} />
			{item.tech && <TechChips tech={item.tech} />}
		</div>
	</div>
);

const EdCV = ({toggle}) => {
	const content = useContent();
	const {cv} = content.ui;

	return (
		<div style={{maxWidth: 780, display: 'flex', flexDirection: 'column', gap: 56}}>
			<header style={{display: 'flex', flexDirection: 'column', gap: 22}}>
				<EdEyebrow toggle={toggle}>{cv.eyebrow}</EdEyebrow>
				<EdDisplay scale={cv.headline.scale}>
					{cv.headline.lead}<br />
					<em style={{fontStyle: 'italic', color: 'var(--ed-dim)'}}>{cv.headline.em}</em><br />
					{cv.headline.tail}
				</EdDisplay>
				<p style={{margin: 0, maxWidth: 620, fontSize: 16, lineHeight: 1.55, color: 'var(--ed-dim)'}}>{content.bio[1]}</p>
				<div className="ed-stats" style={{display: 'flex', gap: 24, fontSize: 13, color: 'var(--ed-dim)', marginTop: 4}}>
					{cv.stats.map(([label, value], i) => (
						<React.Fragment key={label}>
							{i > 0 && <Unstyled> · </Unstyled>}
							<span>{label}: <b style={{color: 'var(--ed-text)', fontWeight: 500}}>{value}</b></span>
						</React.Fragment>
					))}
				</div>
			</header>

			<section>
				<SectionHead title={cv.work} />
				<div className="ed-cards" style={{display: 'flex', flexDirection: 'column'}}>
					{content.work.map((w, i) => <EdWorkRow key={i} item={w} last={i === content.work.length - 1} />)}
				</div>
			</section>

			<section>
				<SectionHead title={cv.education} />
				{content.education.map((e, i) => (
					<div key={i} className="ed-education-row" style={{
						display: 'grid', gridTemplateColumns: '90px 1fr auto', padding: '18px 0', gap: '0 24px',
						borderTop: '1px solid var(--ed-rule)',
						borderBottom: i === content.education.length - 1 ? '1px solid var(--ed-rule)' : 'none',
						alignItems: 'baseline',
					}}>
						<div className="ed-education-head">
							<h3 style={{margin: 0, fontFamily: SERIF, fontSize: 20, fontWeight: 400, lineHeight: 1.2}}>{e.degree}</h3>
							<div style={{fontSize: 13, color: 'var(--ed-dim)', marginTop: 4}}>
								{`${e.school} · ${e.location}`}
							</div>
						</div>
						<Dates start={e.start} end={e.end} style={{fontSize: 12}} />
						<div className="ed-education-body"><Prose markdown={e.description} /></div>
					</div>
				))}
			</section>

			<section>
				<SectionHead title={cv.volunteering} />
				<div className="ed-cards" style={{display: 'flex', flexDirection: 'column'}}>
					{content.volunteering.map((v, i) => <EdWorkRow key={i} item={{...v, company: v.org}} last={i === content.volunteering.length - 1} />)}
				</div>
			</section>

			<section>
				<SectionHead title={cv.languages} />
				{content.languages.map((l, i) => (
					<div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '16px 0', borderTop: '1px solid var(--ed-rule)'}}>
						<span style={{fontFamily: SERIF, fontSize: 22}}>{l.name}</span>
						<Unstyled>: </Unstyled>
						<span style={{fontSize: 12, color: 'var(--ed-dim)', textAlign: 'right'}}>{l.level}</span>
					</div>
				))}
			</section>
		</div>
	);
};

const Inline = ({nodes}) => nodes.map((n, i) => (typeof n === 'string'
	? <React.Fragment key={i}>{n}</React.Fragment>
	: <em key={i} style={{fontStyle: 'italic'}}>{n.em}</em>));

const Prose = ({markdown}) => parseMarkdown(markdown).map((block, i) => (block.type === 'ul'
	? <ul key={i} style={{margin: '10px 0 0', paddingLeft: 18, fontSize: 14, lineHeight: 1.6}}>
		{block.items.map((item, j) => <li key={j}><Inline nodes={item} /></li>)}
	</ul>
	: <p key={i} style={{margin: (i ? '10px' : '14px') + ' 0 0', fontSize: 14, lineHeight: 1.6}}>
		<Inline nodes={block.inline} />
	</p>));

const EdProjects = ({toggle}) => {
	const content = useContent();
	const {projects} = content.ui;

	return (
		<div style={{maxWidth: 780, display: 'flex', flexDirection: 'column', gap: 48}}>
			<header style={{display: 'flex', flexDirection: 'column', gap: 18}}>
				<EdEyebrow toggle={toggle}>{projects.eyebrow}</EdEyebrow>
				<EdDisplay>
					{projects.headline.lead}<br />
					<em style={{fontStyle: 'italic', color: 'var(--ed-dim)'}}>{projects.headline.em}</em>
				</EdDisplay>
				<p style={{margin: 0, maxWidth: 580, fontSize: 16, lineHeight: 1.55, color: 'var(--ed-dim)'}}>
					{projects.intro}
				</p>
			</header>

			<div className="ed-cards" style={{display: 'flex', flexDirection: 'column', gap: 28}}>
				{content.projects.map((p, i) => (
					<article key={i} className="ed-project-card" style={{
						display: 'grid', gridTemplateColumns: '140px 1fr', gap: 28, padding: 28,
						background: 'var(--ed-surface)', border: '1px solid var(--ed-rule)', borderRadius: 16,
					}}>
						<div className="ed-project-logo" aria-hidden="true" style={{
							width: 140, height: 140, borderRadius: 12, overflow: 'hidden',
							background: 'var(--ed-bg)', border: '1px solid var(--ed-rule)',
							display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 18,
						}}>
							<img src={p.logo} alt="" style={{maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block'}} />
						</div>
						<div style={{minWidth: 0}}>
							<header className="ed-project-head" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12}}>
								<h3 style={{margin: 0, fontFamily: SERIF, fontSize: 28, fontWeight: 500, letterSpacing: '-0.01em'}}>{p.name}</h3>
								<a href={`https://${p.url}`} className="ed-project-url" style={{
									fontFamily: MONO, fontSize: 11, color: 'var(--ed-accent)',
									textDecoration: 'none', whiteSpace: 'nowrap', flexShrink: 0,
								}}><span aria-hidden="true">↗ </span>{p.url}</a>
							</header>
							<div style={{fontSize: 14, color: 'var(--ed-dim)', fontStyle: 'italic', marginTop: 4}}>{p.tagline}</div>
							<Prose markdown={p.description} />
							<TechChips tech={p.tech} />
							{p.integrations && <TechChips tech={p.integrations} label={projects.integrations} />}
						</div>
					</article>
				))}
			</div>
		</div>
	);
};

const EdContact = ({toggle}) => {
	const {contact} = useContent().ui;

	return (
		<div style={{maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 40}}>
			<header style={{display: 'flex', flexDirection: 'column', gap: 18}}>
				<EdEyebrow toggle={toggle}>{contact.eyebrow}</EdEyebrow>
				<EdDisplay>
					{contact.headline.lead}<em style={{fontStyle: 'italic', color: 'var(--ed-accent)'}}>{contact.headline.em}</em>{contact.headline.tail}
				</EdDisplay>
				<p style={{margin: 0, maxWidth: 580, fontSize: 16, lineHeight: 1.55, color: 'var(--ed-dim)'}}>
					<span className="hide-for-print">{contact.menu}</span>
					{contact.intro}
				</p>
			</header>

			<div style={{display: 'flex', flexDirection: 'column', gap: 0}}>
				<ContactLinks />
			</div>
		</div>
	);
};

const ContactLinks = () => {
	const content = useContent();

	return (
		<>
			{/* Not an <a>, so the address stays out of the static HTML. */}
			<div className="ed-row ed-contact-row" style={contactRowStyle(false)}>
				<div style={contactLabelStyle}>E-mail</div>
				<div className="ed-row-value" style={{fontFamily: SERIF, fontSize: 24}}><EmailAddress>{content.email}</EmailAddress></div>
				<div style={{color: 'var(--ed-accent)', fontSize: 14}}>↗</div>
			</div>
			<a className="ed-row ed-contact-row" href={`https://${content.linkedin}`} style={contactRowStyle(false)}>
				<div style={contactLabelStyle}>LinkedIn</div>
				<div className="ed-row-value" style={{fontFamily: SERIF, fontSize: 24}}>{content.linkedin}</div>
				<div style={{color: 'var(--ed-accent)', fontSize: 14}}>↗</div>
			</a>
			<a className="ed-row ed-contact-row" href={`https://${content.github}`} style={contactRowStyle(true)}>
				<div style={contactLabelStyle}>GitHub</div>
				<div className="ed-row-value" style={{fontFamily: SERIF, fontSize: 24}}>{content.github}</div>
				<div style={{color: 'var(--ed-accent)', fontSize: 14}}>↗</div>
			</a>
		</>
	);
};

// The rendered side of whoami.txt: who, what and where, then how to reach me.
const EdWhoami = ({toggle}) => {
	const content = useContent();

	return (
		<div style={{maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 40}}>
			<header style={{display: 'flex', flexDirection: 'column', gap: 18}}>
				<EdEyebrow toggle={toggle}>whoami</EdEyebrow>
				<EdDisplay>{content.name}</EdDisplay>
				<p style={{margin: 0, fontFamily: SERIF, fontSize: 20, fontStyle: 'italic', color: 'var(--ed-dim)'}}>{content.tagline}</p>
			</header>

			<div style={{display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 620, fontSize: 16, lineHeight: 1.6}}>
				{content.bio.map((paragraph, i) => <p key={i} style={{margin: 0}}>{paragraph}</p>)}
			</div>

			<div style={{display: 'flex', flexDirection: 'column', gap: 0}}>
				<div className="ed-row" style={contactRowStyle(false)}>
					<div style={contactLabelStyle}>{content.ui.whoami.role}</div>
					<div className="ed-row-value" style={{fontFamily: SERIF, fontSize: 24}}>{content.role}</div>
					<div />
				</div>
				<div className="ed-row" style={contactRowStyle(false)}>
					<div style={contactLabelStyle}>{content.ui.whoami.basedIn}</div>
					<div className="ed-row-value" style={{fontFamily: SERIF, fontSize: 24}}>{content.location}</div>
					<div />
				</div>
				<ContactLinks />
			</div>
		</div>
	);
};

const contactRowStyle = last => ({
	display: 'grid', gridTemplateColumns: '120px 1fr auto', gap: 24, padding: '24px 0',
	alignItems: 'baseline', borderTop: '1px solid var(--ed-rule)',
	borderBottom: last ? '1px solid var(--ed-rule)' : 'none',
	textDecoration: 'none', color: 'var(--ed-text)',
});
const contactLabelStyle = {
	fontFamily: MONO, fontSize: 11, color: 'var(--ed-dim)',
	letterSpacing: '0.1em', textTransform: 'uppercase',
};

const EdNotFound = ({onNavigate}) => {
	const {ui} = useContent();

	return (
		<div style={{maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 18}}>
			<EdEyebrow>{ui.pageTitles[404]}</EdEyebrow>
			<div aria-hidden="true" className="ed-shrug" style={{fontSize: 250, lineHeight: 1}}>🤷‍♂️</div>
			<p style={{margin: 0, maxWidth: 560, fontSize: 16, lineHeight: 1.55, color: 'var(--ed-dim)'}}>
				{ui.notFound.text}
			</p>
			<a href="/" onClick={e => onNavigate('cv', e)} style={{
				fontFamily: MONO, fontSize: 13, color: 'var(--ed-accent)', textDecoration: 'none', marginTop: 4,
			}}>↗ {ui.notFound.home}</a>
		</div>
	);
};

export default EditorialApp;
