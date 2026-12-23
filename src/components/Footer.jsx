import Monograma from "./Monograma";
import BrandArt from "./BrandArt";
import { useLanguage } from "../i18n/language";
import { NAV_ITEMS, SOCIAL_LINKS } from "../data/links";

export default function Footer() {
	const { t } = useLanguage();
	const year = new Date().getFullYear();
	const links = [
		...NAV_ITEMS.map(({ id, href }) => ({ href, label: t.nav[id] })),
		...SOCIAL_LINKS.map((link) => ({ ...link, external: true })),
	];

	return (
		<footer className='border-t border-border py-12'>
			<div className='mx-auto grid w-full max-w-6xl lg:max-w-none gap-10 px-4 sm:px-6 lg:px-8 md:grid-cols-[1fr_auto]'>
				<div>
					<div className='flex items-center gap-3'>
						<Monograma className='h-10 w-auto text-foreground' />
						<span className='text-3xl font-semibold leading-[0.98] tracking-[-0.02em]'>Fede</span>
					</div>
					<p className='mt-4 max-w-sm text-sm text-pretty text-muted-foreground'>{t.footer.quote}</p>
				</div>

				<nav aria-label={t.footer.nav}>
					<ul className='flex flex-wrap gap-x-6'>
						{links.map((link) => (
							<li key={link.href}>
								<a
									href={link.href}
									className='inline-flex min-h-11 items-center font-mono text-xs text-muted-foreground transition-colors hover:text-brand-blue'
									{...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
								>
									{link.label}
								</a>
							</li>
						))}
					</ul>
				</nav>

				<div className='flex items-center justify-between gap-6 border-t border-border pt-6 md:col-span-2'>
					<p className='font-mono text-xs text-muted-foreground'>© {year} Fede · ffede.ar</p>
					<BrandArt src='elementos/franja-arcos' className='w-32 opacity-40' />
				</div>
			</div>
		</footer>
	);
}
