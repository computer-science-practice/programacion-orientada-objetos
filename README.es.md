# Diseño y Programación Orientada a Objetos

Asignatura de Diseño y Programación Orientada a Objetos de **Computer Science Practice**, un proyecto con
material de refuerzo para el Grado en Ingeniería Informática: clases y objetos, encapsulación,
asociaciones, colecciones, herencia, polimorfismo, interfaces, excepciones, pruebas unitarias, lambdas y
el diseño de una aplicación completa. Los programas son de Java 21 y los diagramas, de UML. El contenido
sigue los planes de estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/programacion-orientada-objetos/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos propios. |
| Conceptos | Una ficha por concepto: definiciones, técnicas, métodos… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia. Los temas se publican uno a
uno.

## Temario

Quince temas en cuatro bloques:

**Objetos y clases**

1. Por qué objetos
2. De C a Java
3. Clases y objetos
4. Encapsulación
5. Lo que pertenece a la clase

**Relaciones entre objetos**

6. Asociaciones
7. Agregación, composición y clases asociativas
8. Colecciones y genéricos

**Herencia**

9. Herencia
10. Polimorfismo
11. Clases abstractas e interfaces

**Programas sólidos**

12. Excepciones
13. Pruebas unitarias
14. Lambdas y streams
15. Diseñar una aplicación

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie, los diagramas UML y el despliegue vienen del repositorio
compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Cada cambio que llega a `main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
