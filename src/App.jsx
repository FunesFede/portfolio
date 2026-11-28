import Header from "./components/Header";
import Bento from "./components/Bento";
import Footer from "./components/Footer";

export default function App() {
	return (
		<>
			<a
				href='#contenido'
				className='fixed left-4 -top-20 z-[60] rounded-lg bg-brand-navy px-5 py-3 text-sm font-semibold text-white transition-[top] focus:top-4'
			>
				Saltar al contenido
			</a>
			<Header />
			<main id='contenido' className='pt-24 pb-16'>
				<Bento />
			</main>
			<Footer />
		</>
	);
}
