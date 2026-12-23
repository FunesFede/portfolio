import { useLayoutEffect, useState } from "react";
import { LanguageContext, TEXTS, getInitialLanguage, saveLanguage } from "./language";

export default function LanguageProvider({ children }) {
	const [lang, setLangState] = useState(getInitialLanguage);
	const t = TEXTS[lang];

	useLayoutEffect(() => {
		document.documentElement.lang = lang;
		document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
	}, [lang, t]);

	const setLang = (next) => {
		setLangState(next);
		saveLanguage(next);
	};

	return <LanguageContext value={{ lang, setLang, t }}>{children}</LanguageContext>;
}
