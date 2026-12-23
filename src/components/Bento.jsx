import { useState } from "react";
import Button from "./Button";
import BrandArt from "./BrandArt";
import AreaIcon from "./AreaIcon";
import DownloadIcon from "./DownloadIcon";
import SocialIcon from "./SocialIcon";
import { useLanguage } from "../i18n/language";
import { PROJECTS } from "../data/projects";
import { FORMACION, TECNOLOGIAS } from "../data/skills";
import { CV_URL, EMAIL, SOCIAL_LINKS } from "../data/links";

const TILE = "rounded-xl bg-card ring-1 ring-border transition-[box-shadow,color] hover:ring-brand-blue";
const KICKER = "font-mono text-xs text-muted-foreground";
const SOCIAL_TILE = `${TILE} grid size-full min-h-20 place-items-center text-muted-foreground hover:text-brand-blue`;
// Bandeja de un bento interno: agrupa sus tiles con menos aire que la grilla de afuera.
const TRAY = "h-full rounded-[1.25rem] bg-muted/30 p-2 ring-1 ring-border";
const TILE_TITLE = "text-xl font-semibold tracking-[-0.01em]";

// Tile de título de un bento interno: barra de marca y título grande.
function GroupHeader({ as: Tag = "div", id, kicker, title, className = "" }) {
	return (
		<Tag className={`${TILE} flex flex-col items-center justify-center gap-4 p-6 text-center ${className}`}>
			<span aria-hidden='true' className='h-1 w-8 bg-brand-blue' />
			<div>
				<h2 id={id} className='text-3xl font-semibold tracking-[-0.02em]'>
					{title}
				</h2>
				<p className='mt-2 text-sm text-pretty text-muted-foreground'>{kicker}</p>
			</div>
		</Tag>
	);
}

function Avatar() {
	const { t } = useLanguage();
	const [error, setError] = useState(false);

	return (
		<div className={`${TILE} relative aspect-square overflow-hidden bg-muted lg:aspect-auto`}>
			{error ? (
				<div className='absolute inset-0 grid place-items-center text-7xl font-semibold text-brand-blue' aria-hidden='true'>
					F
				</div>
			) : (
				<img
					src='/avatar.jpg'
					alt={t.hero.photoAlt}
					width={320}
					height={320}
					draggable='false'
					className='absolute inset-0 size-full object-cover'
					onError={() => setError(true)}
				/>
			)}
		</div>
	);
}

function ProjectTile({ project, index }) {
	const { t } = useLanguage();
	const { description, year } = t.projects.items[project.id];

	return (
		<article className={`${TILE} flex h-full flex-col p-6 focus-within:ring-brand-blue md:p-8`}>
			<div className={`flex items-center justify-between ${KICKER}`}>
				<span>{year}</span>
				<span aria-hidden='true'>{String(index + 1).padStart(2, "0")}</span>
			</div>

			<h3 className='mt-6'>
				{project.logo ? (
					<img src={project.logo.src} alt={project.title} width={project.logo.width} height={project.logo.height} className='h-8 w-auto' draggable='false' />
				) : (
					<span className='text-2xl font-semibold tracking-[-0.02em]'>{project.title}</span>
				)}
			</h3>

			<p className='mt-5 flex-1 text-base/7 text-pretty text-foreground/80'>{description}</p>

			<ul className='mt-6 flex flex-wrap gap-2' aria-label={t.projects.tags}>
				{project.tags.map((tag) => (
					<li key={tag} className='rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground'>
						{tag}
					</li>
				))}
			</ul>

			<a href={project.link} target='_blank' rel='noopener' className='group mt-8 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-brand-blue'>
				{t.projects.view} {project.title}
				<svg width='16' height='16' viewBox='0 0 16 16' fill='none' aria-hidden='true' className='transition-transform group-hover:translate-x-0.5'>
					<path d='M3 8h10M9 4l4 4-4 4' stroke='currentColor' strokeWidth='1.5' />
				</svg>
			</a>
		</article>
	);
}

export default function Bento() {
	const { t } = useLanguage();

	return (
		<div className='mx-auto grid w-full max-w-6xl lg:max-w-none grid-cols-1 gap-4 px-4 sm:px-6 lg:px-8 md:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-6'>
			{/* A · Intro */}
			<section id='inicio' aria-labelledby='hero-title' className={`${TILE} scroll-mt-24 flex gap-8 p-6 sm:p-10 md:col-span-2 lg:col-span-3 lg:p-12`}>
				<div className='min-w-0 flex-1'>
					<p className='mb-5 text-sm font-medium text-brand-blue'>{t.hero.kicker}</p>
					<h1 id='hero-title' className='text-5xl font-semibold leading-[1.02] tracking-[-0.03em] text-balance sm:text-6xl lg:text-7xl'>
						{t.hero.greeting} <span className='text-brand-blue'>Fede</span>
					</h1>
					<p className='mt-6 max-w-xl text-lg/8 text-pretty text-foreground/80 sm:text-xl/8'>
						{t.hero.intro}
					</p>
					<p className='mt-4 max-w-xl text-base/7 text-pretty text-muted-foreground'>
						{t.hero.about}
					</p>
					<div className='mt-10 flex flex-wrap gap-3'>
						<Button href={CV_URL}>
							<DownloadIcon />
							{t.cv.downloadFull}
						</Button>
						<Button href='#contacto' variant='outline'>
							{t.hero.contact}
						</Button>
					</div>
				</div>
				<BrandArt src='elementos/arcos-columna' className='w-10 shrink-0 self-end opacity-50' />
			</section>

			{/* B · Foto */}
			<Avatar />

			{/* C · Proyectos: un tile por proyecto */}
			<section id='proyectos' aria-labelledby='projects-title' className='scroll-mt-24 flex flex-col gap-4 lg:col-span-2'>
				<h2 id='projects-title' className='sr-only'>
					{t.projects.title}
				</h2>
				{PROJECTS.map((project, index) => (
					<ProjectTile key={project.id} project={project} index={index} />
				))}
			</section>

			{/* D · Stack: bento interno, un tile por grupo */}
			<section id='habilidades' aria-labelledby='skills-title' className='scroll-mt-24 md:col-span-2 2xl:col-span-6'>
				<div className={`${TRAY} grid gap-2 sm:grid-cols-2 2xl:grid-cols-5`}>
					<GroupHeader as='header' id='skills-title' title={t.skills.title} kicker={t.skills.kicker} className='sm:col-span-2 2xl:col-span-1' />
					{TECNOLOGIAS.map(({ id, items }) => (
						<div key={id} className={`${TILE} p-6`}>
							<h3 className='flex items-center gap-2.5 text-sm text-muted-foreground'>
								<span aria-hidden='true' className='h-0.5 w-2 shrink-0 bg-brand-blue' />
								{t.skills.groups[id]}
							</h3>
							<ul className='mt-3 flex flex-wrap gap-2'>
								{items.map((item) => (
									<li
										key={item}
										className='rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-foreground/85 transition-colors hover:bg-brand-navy hover:text-white'
									>
										{item}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</section>

			{/* E · Formación: bento interno, un tile por área */}
			<section aria-labelledby='formacion-title' className='md:col-span-2 lg:col-span-4 2xl:col-span-6'>
				<ul className={`${TRAY} grid gap-2 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6`}>
					<GroupHeader as='li' id='formacion-title' title={t.education.title} kicker={t.education.kicker} />
					{FORMACION.map(({ id }) => {
						const area = t.education.areas[id];
						return (
							<li key={id} className={`${TILE} p-6`}>
								<AreaIcon area={id} className='size-6 text-foreground/70' />
								<h3 className='mt-4 font-semibold'>{area.title}</h3>
								<p className='mt-1 text-sm/6 text-pretty text-muted-foreground'>{area.phrase}</p>
								<ul className='mt-4 space-y-1.5 text-sm/6 text-pretty text-foreground/85'>
									{area.skills.map((habilidad) => (
										<li key={habilidad} className='flex gap-2.5'>
											<span aria-hidden='true' className='mt-2.5 h-0.5 w-2 shrink-0 bg-brand-blue' />
											{habilidad}
										</li>
									))}
								</ul>
							</li>
						);
					})}
				</ul>
			</section>

			{/* F · UTN */}
			<section aria-labelledby='utn-title' className={`${TILE} flex flex-col justify-between gap-8 p-6 md:p-8 2xl:col-span-2`}>
				<div>
					<p className={KICKER}>Universidad Tecnológica Nacional - FRC</p>
					<h2 id='utn-title' className='mt-2 font-semibold text-pretty'>
						{t.degree.title}
					</h2>
				</div>
				<p className='font-mono text-5xl font-medium tracking-[-0.04em]'>
					{t.degree.year}<span className='ml-2 text-base tracking-normal text-muted-foreground'>{t.degree.yearLabel}</span>
				</p>
			</section>

			{/* G · Contacto */}
			<section id='contacto' aria-labelledby='contact-title' className='scroll-mt-24 lg:col-span-2 2xl:col-span-3'>
				<a href={`mailto:${EMAIL}`} className={`${TILE} flex h-full flex-col justify-between gap-8 p-6 md:p-8`}>
					<div>
						<p className={KICKER}>{t.contact.kicker}</p>
						<h2 id='contact-title' className={`mt-2 ${TILE_TITLE}`}>
							{t.contact.title}
						</h2>
						<p className='mt-3 max-w-md text-base/7 text-pretty text-muted-foreground'>
							{t.contact.text}
						</p>
					</div>
					<span className='flex items-center gap-3'>
						<svg
							width='24'
							height='24'
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='1.75'
							aria-hidden='true'
							className='shrink-0 text-brand-blue'
						>
							<rect x='2' y='4' width='20' height='16' rx='2' />
							<path d='M2 7l10 7 10-7' />
						</svg>
						<span className='min-w-0 break-all text-lg font-semibold tracking-[-0.01em] sm:text-2xl'>{EMAIL}</span>
					</span>
				</a>
			</section>

			{/* H · Redes: bento interno, solo íconos */}
			<nav aria-label={t.contact.social} className='md:col-span-2 lg:col-span-1'>
				<ul className='grid h-full grid-cols-3 gap-4 lg:grid-cols-2 lg:grid-rows-2'>
					{SOCIAL_LINKS.map((link) => (
						<li key={link.label}>
							<a href={link.href} target='_blank' rel='noopener noreferrer' aria-label={link.label} title={link.label} className={SOCIAL_TILE}>
								<SocialIcon label={link.label} className='size-7' />
							</a>
						</li>
					))}
					<li className='lg:col-span-2'>
						<a href={CV_URL} aria-label={t.cv.downloadFull} title={t.cv.downloadFull} className={SOCIAL_TILE}>
							<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' aria-hidden='true' className='size-7'>
								<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
								<path d='M14 2v6h6M12 11v7M9 15l3 3 3-3' />
							</svg>
						</a>
					</li>
				</ul>
			</nav>
		</div>
	);
}
