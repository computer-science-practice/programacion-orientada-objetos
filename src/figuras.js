// @ts-check
// Figuras de los ejercicios (campo `figura` del enunciado y de las opciones de test):
//
//   figura: { java: { es: …, en: … } }      ← un programa de Java, coloreado
//   figura: { diagrama: { … } }            ← un diagrama UML, escrito como los del temario
import '@computer-science-practice/toolkit/programming/styles/codigo.css';
import '@computer-science-practice/toolkit/programming/styles/figuras.css';
import { drawDiagram } from '@computer-science-practice/toolkit/figures/uml';
import { javaHtml } from './java.js';

/** @param {any} figura @param {{ lang: 'es' | 'en'; where: string }} contexto */
export default function figura(figura, { lang, where }) {
	if (figura?.java) {
		const source = figura.java[lang];
		if (!source) throw new Error(`${where}: al programa de la figura le falta el idioma "${lang}".`);
		return `<pre class="codigo codigo-suelto not-content"><code>${javaHtml(source)}</code></pre>`;
	}
	if (figura?.diagrama) {
		const { svg } = drawDiagram(figura.diagrama, lang);
		return `<div class="figura" tabindex="0" role="group" aria-label="${lang === 'en' ? 'Diagram' : 'Diagrama'}">${svg}</div>`;
	}
	throw new Error(`${where}: la figura no es un programa ({ java: { es, en } }) ni un diagrama ({ diagrama: … }).`);
}
