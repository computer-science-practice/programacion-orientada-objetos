// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'programacion-orientada-objetos',
	parts: [
		{ label: { es: 'Objetos y clases', en: 'Objects and classes' }, topics: [1, 2, 3, 4, 5] },
		{ label: { es: 'Relaciones entre objetos', en: 'Relationships between objects' }, topics: [6, 7, 8] },
		{ label: { es: 'Herencia', en: 'Inheritance' }, topics: [9, 10, 11] },
		{ label: { es: 'Programas sólidos', en: 'Robust programs' }, topics: [12, 13, 14, 15] },
	],
	name: { es: 'Diseño y Programación Orientada a Objetos', en: 'Object-Oriented Design and Programming' },
	// Figuras de los ejercicios: programas de Java coloreados y diagramas UML.
	figures: './src/figuras.js',
	starlight: { customCss: ['./src/styles/programacion-orientada-objetos.css', '@computer-science-practice/toolkit/styles/uml.css'] },
	description: {
		es: 'Programar con objetos que colaboran: clases, encapsulación, asociaciones, herencia, polimorfismo, interfaces, excepciones y pruebas, en Java y con diagramas UML.',
		en: 'Programming with objects that work together: classes, encapsulation, associations, inheritance, polymorphism, interfaces, exceptions and testing, in Java and with UML diagrams.',
	},
});
