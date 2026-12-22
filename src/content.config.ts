import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { conceptSchema, conceptsLoader } from '@computer-science-practice/toolkit/concepts';
import {
	exerciseSchema,
	exercisesLoader,
	topicSchema,
	topicsLoader,
} from '@computer-science-practice/toolkit/exercises';
import { objectsSchema } from '@computer-science-practice/toolkit/figures/objects';
import { diagramSchema } from '@computer-science-practice/toolkit/figures/uml';

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	// Fichas de concepto: un YAML por concepto en src/content/conceptos/.
	conceptos: defineCollection({ loader: conceptsLoader(), schema: conceptSchema }),
	// Ejercicios: un YAML por ejercicio en src/content/ejercicios/<tema>/.
	ejercicios: defineCollection({ loader: exercisesLoader(), schema: exerciseSchema() }),
	// Diagramas UML de clases y de objetos del temario: src/content/diagramas/<tema>/<nombre>.yaml.
	diagramas: defineCollection({ loader: glob({ pattern: '**/*.yaml', base: './src/content/diagramas' }), schema: diagramSchema }),
	// Objetos de Java en memoria, para el temario: src/content/objetos/<tema>/<nombre>.yaml.
	objetos: defineCollection({ loader: glob({ pattern: '**/*.yaml', base: './src/content/objetos' }), schema: objectsSchema }),
	// Configuración de cada tema (cuántos ejercicios de cada nivel se sortean): src/content/temas/.
	temas: defineCollection({ loader: topicsLoader(), schema: topicSchema }),
};
