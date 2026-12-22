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
| Ejercicios | Práctica interactiva con pistas y explicación, y un examen por tema. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Proyectos | Cuatro programas de Java a medias para descargar y completar, con sus pruebas y una solución. |
| Recursos | Cómo instalar Java, y vídeos, apuntes abiertos, herramientas y cursos externos. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Quince temas en cuatro bloques:

**Objetos y clases**

1. [Por qué objetos](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-1/)
2. [De C a Java](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-2/)
3. [Clases y objetos](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-3/)
4. [Encapsulación](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-4/)
5. [Lo que pertenece a la clase](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-5/)

**Relaciones entre objetos**

6. [Asociaciones](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-6/)
7. [Agregación, composición y clases asociativas](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-7/)
8. [Colecciones y genéricos](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-8/)

**Herencia**

9. [Herencia](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-9/)
10. [Polimorfismo](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-10/)
11. [Clases abstractas e interfaces](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-11/)

**Programas sólidos**

12. [Excepciones](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-12/)
13. [Pruebas unitarias](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-13/)
14. [Lambdas y streams](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-14/)
15. [Diseñar una aplicación](https://computer-science-practice.github.io/programacion-orientada-objetos/temario/tema-15/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en una carpeta por tema)
src/figuras.js           ← figuras de los ejercicios: programas de Java y diagramas UML
public/proyectos/        ← los ZIP de los proyectos (en/ para los de inglés)
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie, los diagramas UML y el despliegue vienen del repositorio
compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
