import { createContext, useContext } from "react";
import es from "./es";
import en from "./en";

export const TEXTS = { es, en };
export const LANGUAGES = Object.keys(TEXTS);

const STORAGE_KEY = "lang";
const isLanguage = (value) => LANGUAGES.includes(value);

// Prioridad: ?lang= en la URL, elección guardada, idioma del navegador. Si no hay ninguno conocido, inglés.
export function getInitialLanguage() {
	const fromUrl = new URLSearchParams(window.location.search).get("lang");
	if (isLanguage(fromUrl)) return fromUrl;

	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (isLanguage(saved)) return saved;
	} catch {
		// Almacenamiento bloqueado: se sigue con el idioma del navegador.
	}

	return navigator.languages.map((tag) => tag.slice(0, 2).toLowerCase()).find(isLanguage) ?? "en";
}

export function saveLanguage(lang) {
	try {
		localStorage.setItem(STORAGE_KEY, lang);
	} catch {
		// Sin almacenamiento, la elección dura hasta recargar.
	}

	// Si la URL ya trae ?lang=, se actualiza para que no pise la elección al recargar.
	const url = new URL(window.location.href);
	if (url.searchParams.has("lang")) {
		url.searchParams.set("lang", lang);
		window.history.replaceState(window.history.state, "", url);
	}
}

export const LanguageContext = createContext(null);

/** Devuelve `{ lang, setLang, t }`, donde `t` son los textos del idioma activo. */
export const useLanguage = () => useContext(LanguageContext);
