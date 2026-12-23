import { LANGUAGES, useLanguage } from "../i18n/language";

const NAMES = { es: "Español", en: "English" };

export default function LanguageSwitch() {
	const { lang, setLang, t } = useLanguage();

	return (
		<div role='group' aria-label={t.language} className='flex h-11 items-center rounded-lg p-1 ring-1 ring-inset ring-border md:h-9'>
			{LANGUAGES.map((code) => (
				<button
					key={code}
					type='button'
					lang={code}
					title={NAMES[code]}
					aria-label={`${code.toUpperCase()}, ${NAMES[code]}`}
					aria-pressed={lang === code}
					onClick={() => setLang(code)}
					className='h-full cursor-pointer rounded-md px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground aria-pressed:bg-muted aria-pressed:text-foreground'
				>
					{code.toUpperCase()}
				</button>
			))}
		</div>
	);
}
