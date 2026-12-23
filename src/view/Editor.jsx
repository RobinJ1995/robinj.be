import React, {useState, useEffect, useRef} from 'react';
import {CONTENT, useContent} from '../content';
import {parseMarkdown, inlineToText} from '../markdown';
import EmailAddress from '../component/EmailAddress';

const FILES = [
	{id: 'whoami', name: 'whoami.txt', kind: 'txt'},
	{id: 'cv', name: 'cv.md', kind: 'md'},
	{id: 'side-quests', name: 'side-quests.yml', kind: 'yml'},
	{id: 'contact', name: 'contact.yml', kind: 'yml'},
];

// Decorative user@host; EmailAddress keeps it out of the static HTML.
const Host = () => <EmailAddress asText>{CONTENT.email}</EmailAddress>;

const RunIcon = () => (
	<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
		<path d="M4 2.6v10.8a.9.9 0 0 0 1.37.77l8.6-5.4a.9.9 0 0 0 0-1.54l-8.6-5.4A.9.9 0 0 0 4 2.6z" fill="currentColor" />
	</svg>
);

// A caret that moves around (mouse, arrow keys) while nothing changes: like the
// rest of the system, the files are read-only. Input can be cancelled, except
// an IME's; after one, the view is rebuilt (`key`) as it was.
const useReadOnlyText = label => {
	const ref = useRef(null);
	const [version, setVersion] = useState(0);

	useEffect(() => {
		const el = ref.current;
		const refuse = e => e.preventDefault();
		const restore = () => setVersion(v => v + 1);
		el.addEventListener('beforeinput', refuse);
		el.addEventListener('compositionend', restore);

		return () => {
			el.removeEventListener('beforeinput', refuse);
			el.removeEventListener('compositionend', restore);
		};
	}, [version]);

	return [version, {
		ref,
		className: 'editor-text',
		contentEditable: true,
		suppressContentEditableWarning: true,
		spellCheck: false,
		role: 'textbox',
		'aria-label': label,
		'aria-multiline': true,
		'aria-readonly': true,
	}];
};

const kindGlyph = k => ({md: 'M', json: '{}', yml: 'Y', txt: 'T'}[k] || '·');
const kindColor = k => ({md: 'var(--editor-accent2)', json: 'var(--editor-num)', yml: 'var(--editor-str)', txt: 'var(--editor-dim)'}[k] || 'var(--editor-dim)');
const kindLang = k => ({md: 'Markdown', json: 'JSON', yml: 'YAML', txt: 'Plain Text'}[k] || '');

const EDITOR_STYLE = {
	width: '100%', height: '100%', background: 'var(--editor-bg)',
	fontFamily: 'var(--editor-font)',
	color: 'var(--editor-text)', fontSize: 13.5, display: 'flex', flexDirection: 'column',
};
const SIDEBAR_STYLE = {
	width: 260, flexShrink: 0, background: 'var(--editor-sidebar)',
	borderRight: '1px solid var(--editor-rule)', padding: '18px 0',
	display: 'flex', flexDirection: 'column',
};
const STATUSBAR_STYLE = {
	height: 24, flexShrink: 0, background: 'var(--editor-statusbar-bg)',
	borderTop: '1px solid var(--editor-rule)', display: 'flex', alignItems: 'center',
	padding: '0 14px', fontSize: 11, color: 'var(--editor-dim)', gap: 16,
};

const NoOpenFiles = () => (
	<div style={{
		height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
		background: 'var(--editor-surface)', color: 'var(--editor-dim)', fontSize: 13,
	}}>No open files</div>
);

const EditorApp = ({page, onNavigate, onToggleView, onClose = null}) => {
	const git = useGitStats();
	const {language} = useContent();
	// A tab for each file viewed in this editor; closing one doesn't change the page.
	const [tabs, setTabs] = useState([page]);
	const file = tabs.includes(page) ? page : null;

	useEffect(() => {
		setTabs(t => (t.includes(page) ? t : [...t, page]));
	}, [page]);

	const openFile = (id, e) => {
		setTabs(t => (t.includes(id) ? t : [...t, id]));
		if (id === page) {
			e.preventDefault();
		} else {
			onNavigate(`${id}/source`, e);
		}
	};

	const closeTab = (id, e) => {
		e.preventDefault();
		const rest = tabs.filter(t => t !== id);
		setTabs(rest);
		if (id === page && rest.length > 0) {
			onNavigate(`${rest[Math.min(tabs.indexOf(id), rest.length - 1)]}/source`);
		}
	};

	return (
		<div className="editor" style={EDITOR_STYLE}>
			<EditorChrome page={page} onToggleView={onToggleView} onClose={onClose} />
			<div className="editor-body" style={{flex: 1, display: 'flex', minHeight: 0}}>
				<EditorSidebar page={file} git={git} onOpen={openFile} />
				<div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, minHeight: 0}}>
					<EditorTabs tabs={tabs} page={file} onNavigate={onNavigate} onCloseTab={closeTab} />
					<div lang={language} data-localised={language} style={{flex: 1, overflow: 'hidden', position: 'relative'}}>
						{file === 'whoami' && <EditorWhoami />}
						{file === 'cv' && <EditorCV />}
						{file === 'side-quests' && <EditorProjects />}
						{file === 'contact' && <EditorContact />}
						{file === null && <NoOpenFiles />}
					</div>
					<EditorStatusbar page={file} git={git} />
				</div>
			</div>
		</div>
	);
};

// With no `page`, no portfolio is open: there's nothing to run.
const EditorChrome = ({page, title = '~/portfolio', onToggleView, onClose}) => {
	const renderedHref = page ? `/${page}` : '/';
	const close = onClose
		? e => {
			e.preventDefault();
			onClose();
		}
		: onToggleView;

	return (
		<div className="editor-chrome" data-titlebar style={{
			height: 38, background: 'var(--editor-chrome)', borderBottom: '1px solid var(--editor-rule)',
			display: 'flex', alignItems: 'center', padding: '0 10px 0 14px', gap: 14, flexShrink: 0,
		}}>
			<div className="editor-chrome-side" style={{width: 150, display: 'flex'}}>
				{page && (
					<a href={renderedHref} onClick={onToggleView} title="Run" aria-label="Run" className="editor-run">
						<RunIcon />
					</a>
				)}
			</div>
			<div className="editor-title" style={{flex: 1, textAlign: 'center', color: 'var(--editor-dim)', fontSize: 12, letterSpacing: '0.04em'}}>
				{title}
			</div>
			<div className="editor-chrome-side" style={{display: 'flex', width: 150, justifyContent: 'flex-end'}}>
				<a href={renderedHref} onClick={close}
					title="Close" aria-label="Close the source view" className="editor-close"
					style={{
						width: 26, height: 26, borderRadius: '50%', background: 'var(--editor-close-bg)',
						color: 'var(--editor-text)', display: 'flex', alignItems: 'center', justifyContent: 'center',
					}}>
					<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
						<path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
					</svg>
				</a>
			</div>
		</div>
	);
};

// Fetched on mount, so SSR and hydration both render the placeholders.
const GIT_REPO = 'RobinJ1995/robinj.be';

const relativeTime = iso => {
	const then = new Date(iso).getTime();
	if (Number.isNaN(then)) {
		return null;
	}
	const secs = Math.max(0, Math.round((Date.now() - then) / 1000));
	const units = [['y', 31536000], ['mo', 2592000], ['d', 86400], ['h', 3600], ['m', 60]];
	for (const [label, size] of units) {
		if (secs >= size) {
			return `${Math.floor(secs / size)}${label} ago`;
		}
	}
	return 'just now';
};

// Asked once per page load, however often the editor opens: GitHub answers 60
// requests an hour without a login, and then nothing.
let gitStats = null;

const fetchGitStats = () => {
	gitStats ??= (async () => {
		const ctrl = new AbortController();
		const timer = setTimeout(() => ctrl.abort(), 6000);
		try {
			const repo = await fetch(`https://api.github.com/repos/${GIT_REPO}`, {signal: ctrl.signal})
				.then(r => (r.ok ? r.json() : Promise.reject(new Error('repo'))));
			const branch = repo.default_branch || 'master';
			const next = {branch, lastCommit: relativeTime(repo.pushed_at) || '…'};

			const res = await fetch(`https://api.github.com/repos/${GIT_REPO}/commits?per_page=1&sha=${branch}`, {signal: ctrl.signal});
			if (res.ok) {
				const link = res.headers.get('Link');
				const match = link && link.match(/[?&]page=(\d+)>;\s*rel="last"/);
				if (match) {
					next.commitCount = Number(match[1]);
				}
				const [latest] = await res.json();
				next.head = latest?.sha?.slice(0, 7) ?? null;
			}

			return next;
		} catch {
			/* Offline or rate-limited: keep the placeholders. */
			return {};
		} finally {
			clearTimeout(timer);
		}
	})();

	return gitStats;
};

// For tests: forget what GitHub said.
export const forgetGitStats = () => {
	gitStats = null;
};

const useGitStats = () => {
	const [stats, setStats] = useState({branch: 'master', lastCommit: '…', commitCount: null, head: null});

	useEffect(() => {
		let current = true;
		fetchGitStats().then(next => current && setStats(prev => ({...prev, ...next})));

		return () => {
			current = false;
		};
	}, []);

	return stats;
};

const EditorSidebar = ({page, git, onOpen}) => {
	const filesRef = useRef(null);
	const content = useContent();

	// On a phone the file list is a strip that scrolls sideways: keep the open file in
	// view, again once the fonts have loaded and widened the names.
	useEffect(() => {
		const centre = () => {
			const files = filesRef.current;
			const active = files?.querySelector('[aria-current]');
			if (active && files.scrollWidth > files.clientWidth) {
				const offset = active.getBoundingClientRect().left - files.getBoundingClientRect().left;
				files.scrollLeft += offset - (files.clientWidth - active.offsetWidth) / 2;
			}
		};
		centre();
		document.fonts?.addEventListener('loadingdone', centre);

		return () => document.fonts?.removeEventListener('loadingdone', centre);
	}, [page]);

	return (
		<aside className="editor-sidebar" style={SIDEBAR_STYLE}>
			<div className="editor-sidebar-extra" style={{padding: '0 18px 14px', display: 'flex', alignItems: 'center', gap: 12}}>
				<div style={{width: 38, height: 38, borderRadius: '50%', overflow: 'hidden', border: '1px solid var(--editor-rule)'}}>
					<img src="/img/me.webp" alt={CONTENT.name} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
				</div>
				<div style={{minWidth: 0}}>
					<div style={{fontSize: 13, fontWeight: 600, color: 'var(--editor-text)'}}>{CONTENT.name}</div>
					<div lang={content.language} data-localised={content.language} style={{fontSize: 11, color: 'var(--editor-dim)'}}>{content.location}</div>
				</div>
			</div>

			<div className="editor-sidebar-extra" style={{
				padding: '6px 18px', color: 'var(--editor-dim)', fontSize: 10, letterSpacing: '0.1em',
				textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 6,
			}}>
				<span>▾</span><span>portfolio</span>
			</div>

			<nav ref={filesRef} className="editor-files" style={{display: 'flex', flexDirection: 'column'}}>
				{FILES.map(f => {
					const active = page === f.id;
					return (
						<a key={f.id} href={`/${f.id}/source`} aria-label={f.name}
							aria-current={active ? 'page' : undefined}
							onClick={e => onOpen(f.id, e)}
							className="editor-file"
							style={{
								textAlign: 'left', padding: '7px 18px 7px 32px', fontSize: 13, textDecoration: 'none',
								color: active ? 'var(--editor-text)' : 'var(--editor-dim)',
								background: active ? 'var(--editor-surface)' : 'transparent',
								borderLeft: `2px solid ${active ? 'var(--editor-accent)' : 'transparent'}`,
								display: 'flex', alignItems: 'center', gap: 10,
							}}>
							<span style={{color: kindColor(f.kind)}}>{kindGlyph(f.kind)}</span>
							<span>{f.name}</span>
						</a>
					);
				})}
			</nav>

			<div className="editor-sidebar-extra" style={{marginTop: 18, padding: '0 18px'}}>
				<div style={{color: 'var(--editor-dim)', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8}}>▾ git</div>
				<div style={{fontSize: 11.5, color: 'var(--editor-dim)', lineHeight: 1.6, paddingLeft: 14}}>
					<div><span style={{color: 'var(--editor-accent)'}}>●</span> branch: <span style={{color: 'var(--editor-text)'}}>{git.branch}</span></div>
					<div><span style={{color: 'var(--editor-accent2)'}}>●</span> last commit: {git.lastCommit}</div>
					<div><span style={{color: 'var(--editor-num)'}}>●</span> {git.commitCount != null ? `${git.commitCount} commits` : '… commits'}</div>
				</div>
			</div>

			<div className="editor-sidebar-extra" style={{marginTop: 'auto', padding: '14px 18px', borderTop: '1px solid var(--editor-rule)', fontSize: 11, color: 'var(--editor-dim)', lineHeight: 1.6}}>
				<div><EmailAddress>{CONTENT.email}</EmailAddress></div>
				<div>{CONTENT.github}</div>
			</div>
		</aside>
	);
};

const EditorTabs = ({tabs, page, onNavigate, onCloseTab}) => (
	<div className="editor-tabs" style={{
		display: 'flex', borderBottom: '1px solid var(--editor-rule)', background: 'var(--editor-chrome)',
		flexShrink: 0, paddingTop: 4, paddingLeft: 4, minHeight: 38,
	}}>
		{tabs.map(id => {
			const f = FILES.find(x => x.id === id);
			const active = page === id;
			return (
				<div key={id} className="editor-tab" style={{
					fontSize: 12,
					color: active ? 'var(--editor-text)' : 'var(--editor-dim)',
					background: active ? 'var(--editor-surface)' : 'transparent',
					borderTop: `1px solid ${active ? 'var(--editor-rule)' : 'transparent'}`,
					borderLeft: `1px solid ${active ? 'var(--editor-rule)' : 'transparent'}`,
					borderRight: `1px solid ${active ? 'var(--editor-rule)' : 'transparent'}`,
					borderRadius: '6px 6px 0 0', marginRight: 1, position: 'relative', top: 1,
					display: 'flex', alignItems: 'center',
				}}>
					<a href={`/${id}/source`} aria-label={f.name} onClick={e => onNavigate(`${id}/source`, e)} style={{
						padding: '8px 0 9px 16px', color: 'inherit', textDecoration: 'none',
						display: 'flex', alignItems: 'center', gap: 7,
					}}>
						<span style={{color: kindColor(f.kind), fontSize: 10}}>{kindGlyph(f.kind)}</span>
						{f.name}
					</a>
					<button type="button" className="editor-tab-close" aria-label={`Close ${f.name}`} onClick={e => onCloseTab(id, e)} style={{
						padding: '8px 12px 9px 8px', border: 0, background: 'transparent',
						color: 'var(--editor-dim)', fontFamily: 'inherit', fontSize: 14, lineHeight: 1,
					}}>×</button>
				</div>
			);
		})}
	</div>
);

const EditorStatusbar = ({page, git}) => {
	const f = FILES.find(x => x.id === page);
	return (
		<div className="editor-statusbar" style={STATUSBAR_STYLE}>
			<span><span style={{color: 'var(--editor-accent)'}}>●</span> ready</span>
			<span className="editor-status-extra">{git.branch}</span>
			<span className="editor-status-extra">UTF-8</span>
			<span className="editor-status-extra">LF</span>
			<span>{kindLang(f?.kind)}</span>
			<span style={{marginLeft: 'auto'}}>Robin Jacobs · {git.head ?? '…'}</span>
		</div>
	);
};

// ─── Content viewers ─────────────────────────────────────────────────────────

// A line is a node, or {node, hang} to indent it by `hang` columns. One gutter number per line, however it wraps.
const CodePane = ({name, lines}) => {
	const [version, text] = useReadOnlyText(name);

	return (
		<div key={version} {...text} style={{height: '100%', overflowY: 'auto', background: 'var(--editor-surface)', padding: '18px 0', fontSize: 13, lineHeight: 1.7}}>
			{lines.map((l, i) => {
				const obj = l && typeof l === 'object' && 'node' in l;
				const node = obj ? l.node : l;
				const hang = obj ? l.hang : 0;
				return (
					<div key={i} style={{display: 'flex', alignItems: 'flex-start'}}>
						<div contentEditable={false} className="editor-gutter" style={{
							color: 'var(--editor-com)', textAlign: 'right', userSelect: 'none', cursor: 'default',
							paddingRight: 14, marginRight: 18, minWidth: 36, flexShrink: 0,
							borderRight: '1px solid var(--editor-rule)', alignSelf: 'stretch',
							fontSize: 11.5, fontVariantNumeric: 'tabular-nums',
						}}>{i + 1}</div>
						<div className="editor-line" style={{
							flex: 1, paddingRight: 32, minWidth: 0,
							whiteSpace: 'pre-wrap', overflowWrap: 'anywhere',
							paddingLeft: hang ? `${hang}ch` : 0,
						}}>{node === '' ? '​' : node}</div>
					</div>
				);
			})}
		</div>
	);
};

const H = s => <span style={{color: 'var(--editor-kw)', fontWeight: 600}}>{s}</span>;
const Sub = s => <span style={{color: 'var(--editor-accent2)', fontWeight: 600}}>{s}</span>;
const Str = s => <span style={{color: 'var(--editor-str)'}}>{s}</span>;
const Com = s => <span style={{color: 'var(--editor-com)', fontStyle: 'italic'}}>{s}</span>;
const Tag = s => <span style={{color: 'var(--editor-num)'}}>{s}</span>;
const Key = s => <span style={{color: 'var(--editor-kw)'}}>{s}</span>;

const EditorWhoami = () => {
	const [version, text] = useReadOnlyText('whoami.txt');
	const content = useContent();
	const prompt = (
		<span>
			<span style={{color: 'var(--editor-accent)'}}><Host /></span>
			<span style={{color: 'var(--editor-dim)'}}>:</span>
			<span style={{color: 'var(--editor-accent2)'}}>~</span>
			<span style={{color: 'var(--editor-dim)'}}>$ </span>
		</span>
	);
	return (
		<div key={version} {...text} className={`${text.className} editor-whoami`} style={{height: '100%', overflowY: 'auto', background: 'var(--editor-surface)', padding: '24px 28px', lineHeight: 1.7}}>
			<div>{prompt}<span>whoami</span></div>
			<div style={{color: 'var(--editor-text)', marginBottom: 14}}>{content.name}</div>

			<div>{prompt}<span>cat ~/.profile</span></div>
			<pre style={{margin: '4px 0 16px', fontFamily: 'inherit', whiteSpace: 'pre-wrap', color: 'var(--editor-text)'}}>
{`# ─────────────────────────────
# ${content.name}
# ${content.tagline}
# ─────────────────────────────
export ROLE="${content.role}"
export LOCATION="${content.location}"
`}
			</pre>

			<div>{prompt}<span>fortune --about-me</span></div>
			<div style={{color: 'var(--editor-text)', maxWidth: 700, marginBottom: 6}}>{content.bio[0]}</div>
			<div style={{color: 'var(--editor-text)', maxWidth: 700, marginBottom: 18}}>{content.bio[1]}</div>

			<div>{prompt}<span>ls -la ./contact</span></div>
			<div style={{margin: '4px 0 16px', color: 'var(--editor-text)', whiteSpace: 'pre-wrap'}}>
				<div>-rw-r--r--  robin  e-mail     <EmailAddress>{content.email}</EmailAddress></div>
				<div>{`-rw-r--r--  robin  linkedin   ${content.linkedin}`}</div>
				<div>{`-rw-r--r--  robin  github     ${content.github}`}</div>
			</div>

			<div>{prompt}<span className="editor-cursor">&nbsp;</span></div>
		</div>
	);
};

// Prints the Markdown as written, one line per paragraph or bullet.
const markdownBody = (markdown, hang = 2) => parseMarkdown(markdown).flatMap((block, i) => [
	...(i ? [''] : []),
	...(block.type === 'ul'
		? block.items.map(item => ({hang, node: <>{H('-')} {inlineToText(item)}</>}))
		: [{hang, node: <>{inlineToText(block.inline)}</>}]),
]);

const EditorCV = () => {
	const content = useContent();
	const {cv} = content.ui;
	const lines = [];
	lines.push(<>{H('#')} {cv.eyebrow}</>);
	lines.push(<>{Com('> ' + content.bio[0])}</>);
	lines.push('');
	lines.push(<>{H('##')} {cv.work}</>);
	content.work.forEach(w => {
		lines.push('');
		lines.push(<>{Sub('###')} {w.title} {Com('@')} <b>{w.company}</b> {Tag(`[${w.start} → ${w.end}]`)}</>);
		lines.push(<>{Com(`  ${w.location} · ${w.type}`)}</>);
		markdownBody(w.description).forEach(line => lines.push(line));
		if (w.tech) {
			lines.push(<>  {Tag('tech:')} {w.tech.map((t, i) => <React.Fragment key={i}>{i ? ', ' : ''}{Str(`"${t}"`)}</React.Fragment>)}</>);
		}
	});
	lines.push('');
	lines.push(<>{H('##')} {cv.education}</>);
	content.education.forEach(e => {
		lines.push('');
		lines.push(<>{Sub('###')} {e.degree} {Com('@')} <b>{e.school}</b> {Tag(`[${e.start} → ${e.end}]`)}</>);
		lines.push(<>{Com(`  ${e.location}`)}</>);
		markdownBody(e.description).forEach(line => lines.push(line));
	});
	lines.push('');
	lines.push(<>{H('##')} {cv.volunteering}</>);
	content.volunteering.forEach(v => {
		lines.push(<>  {H('-')} <b>{v.title}</b> {Com('@')} {v.org} {Tag(`[${v.start} → ${v.end}]`)} {Com(v.location)}</>);
		markdownBody(v.description, 4).forEach(line => lines.push(line));
	});
	lines.push('');
	lines.push(<>{H('##')} {cv.languages}</>);
	content.languages.forEach(l => {
		lines.push(<>  {H('-')} <b>{l.name}</b>: {l.level}</>);
	});

	return <CodePane name="cv.md" lines={lines} />;
};

// The description as a YAML folded block (`>`), one line per paragraph or bullet.
const foldedBlock = markdown => parseMarkdown(markdown).flatMap((block, i) => [
	...(i ? [''] : []),
	...(block.type === 'ul'
		? block.items.map(item => ({
			hang: 4, node: <span style={{color: 'var(--editor-text)'}}>{`- ${inlineToText(item)}`}</span>,
		}))
		: [{hang: 4, node: <span style={{color: 'var(--editor-text)'}}>{inlineToText(block.inline)}</span>}]),
]);

const EditorProjects = () => {
	const content = useContent();
	const Dash = <span style={{color: 'var(--editor-dim)'}}>-</span>;
	const list = items => <>{items.map((t, j) => <React.Fragment key={j}>{j ? ', ' : '['}{Str(t)}</React.Fragment>)}]</>;
	const lines = [];
	content.projects.forEach((p, i) => {
		if (i) {
			lines.push('');
		}
		lines.push(<>{Dash} {Key('name')}: {Str(p.name)}</>);
		lines.push(<>  {Key('url')}: {Str(`https://${p.url}`)}</>);
		lines.push(<>  {Key('description')}: {Str('>')}</>);
		foldedBlock(p.description).forEach(line => lines.push(line));
		lines.push(<>  {Key('stack')}: {list(p.tech)}</>);
		if (p.integrations) {
			lines.push(<>  {Key('integration_with')}: {list(p.integrations)}</>);
		}
	});

	return <CodePane name="side-quests.yml" lines={lines} />;
};

const EditorContact = () => {
	const content = useContent();
	const lines = [
		<>{Com(`# ${content.ui.contact.greeting}`)}</>,
		<>{Key('name')}: {Str(content.name)}</>,
		<>{Key('location')}: {Str(content.location)}</>,
		<>{Key('channels')}:</>,
		<>  {Key('- email')}: <span style={{color: 'var(--editor-str)'}}><EmailAddress>{content.email}</EmailAddress></span></>,
		<>  {Key('- linkedin')}: {Str(`https://${content.linkedin}`)}</>,
		<>  {Key('- github')}: {Str(`https://${content.github}`)}</>,
	];
	return <CodePane name="contact.yml" lines={lines} />;
};

// The editor with nothing of the portfolio open: an empty window, or with `file`
// a new file, {name, text}, whose text only the desktop writes.
export const BlankEditor = ({file, onClose}) => (
	<div className="editor" style={EDITOR_STYLE}>
		<EditorChrome title={file?.name ?? 'Editor'} onClose={onClose} />
		<div className="editor-body" style={{flex: 1, display: 'flex', minHeight: 0}}>
			<aside className="editor-sidebar" style={SIDEBAR_STYLE}>
				<nav className="editor-files" aria-label="Files" />
			</aside>
			<div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, minHeight: 0}}>
				{file && (
					<div className="editor-tabs" style={{
						display: 'flex', borderBottom: '1px solid var(--editor-rule)', background: 'var(--editor-chrome)',
						flexShrink: 0, paddingTop: 4, paddingLeft: 4, minHeight: 38,
					}}>
						<div className="editor-tab" style={{
							fontSize: 12, color: 'var(--editor-text)', background: 'var(--editor-surface)',
							border: '1px solid var(--editor-rule)', borderBottom: 0, borderRadius: '6px 6px 0 0',
							position: 'relative', top: 1, padding: '8px 16px 9px',
						}}>{file.name}</div>
					</div>
				)}
				<div style={{flex: 1, overflow: 'hidden', position: 'relative'}}>
					{file ? <CodePane name={file.name} lines={file.text.split('\n')} /> : <NoOpenFiles />}
				</div>
				<div className="editor-statusbar" style={STATUSBAR_STYLE}>
					<span><span style={{color: 'var(--editor-accent)'}}>●</span> ready</span>
					{file && <span>Plain Text</span>}
				</div>
			</div>
		</div>
	</div>
);

export default EditorApp;
