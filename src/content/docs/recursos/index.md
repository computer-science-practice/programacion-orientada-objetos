---
title: Recursos
description: Cómo instalar Java para programar, y recursos externos de Diseño y Programación Orientada a Objetos.
sidebar:
  order: 0
tableOfContents: false
---

La web no ejecuta Java: para programar de verdad hace falta tenerlo en tu ordenador. Aquí se explica
cómo, y después vienen vídeos, apuntes abiertos, herramientas y cursos de fuera de esta web que sirven
para la asignatura. Todos son gratuitos. Junto a cada uno se indica el idioma y los temas en los que más
ayuda.

## Programar en tu ordenador

1. **Instala Java.** [Eclipse Temurin](https://adoptium.net/temurin/releases/) · inglés. Es una
   distribución gratuita y abierta de Java. Elige la versión 21 (o una más nueva) y el instalador de tu
   sistema. Para comprobarlo, abre una terminal y escribe `java -version`.
2. **Compila y ejecuta.** Con un programa de un solo archivo, `java Programa.java` lo compila y lo
   ejecuta en un paso. Con varios archivos, `javac *.java` y después `java` y el nombre de la clase que
   tiene el `main` (tema 2).
3. **Usa un entorno de programación** cuando el programa tenga varias clases. Cualquiera de estos
   sirve:
   - **[IntelliJ IDEA](https://www.jetbrains.com/idea/download/)** · inglés. Tiene una versión gratuita
     con todo lo de Java, también JUnit. Avisa de los errores mientras escribes.
   - **[Visual Studio Code con Java](https://code.visualstudio.com/docs/java/java-tutorial)** · inglés.
     Un editor ligero, con las extensiones de Java que se explican en el enlace.
   - **[BlueJ](https://www.bluej.org/)** · inglés. Un entorno sencillo pensado para aprender objetos:
     dibuja las clases como un diagrama y deja crear objetos y enviarles mensajes con el ratón. Temas 3 a
     11.
4. **Para las pruebas (tema 13)**, los entornos añaden JUnit solos. Desde la terminal, basta con el
   [lanzador de JUnit](https://repo1.maven.org/maven2/org/junit/platform/junit-platform-console-standalone/),
   un único archivo `.jar` (elige la carpeta de la versión más alta). La
   [guía de JUnit](https://docs.junit.org/) · inglés, lo explica todo; la versión actual, JUnit 6, se
   escribe igual que la del temario.

## Vídeos

- **[Curso Java desde cero, Píldoras Informáticas](https://www.youtube.com/playlist?list=PLU8oAlHdN5BktAXdEVCLUYzvDyqRQJ2lk)**
  · español. Un curso muy largo grabado en 2014, con una versión antigua de Java, pero con las ideas
  explicadas despacio. Interesan los vídeos 27 a 54 (clases, constructores, `static`, herencia,
  polimorfismo, clases abstractas e interfaces) y las colecciones, desde el 179. Las aplicaciones
  gráficas quedan fuera de esta asignatura. Temas 3 a 11.

## Apuntes y libros abiertos

- **[Programación Orientada a Objetos con Java, CATEDU](https://libros.catedu.es/books/programacion-orientada-a-objetos-java)**
  · español. Libro abierto (Creative Commons) del Centro Aragonés de Tecnologías para la Educación.
  El capítulo "Introducción a la POO" recorre clases, constructores, `static`, encapsulación, herencia,
  polimorfismo, interfaces y clases abstractas con ejemplos cortos. Temas 3 a 11.
- **[Think Java, Allen B. Downey y Chris Mayfield](https://greenteapress.com/wp/think-java-2e/)** ·
  inglés. Libro abierto (Creative Commons) para leer en línea o en PDF. Los objetos llegan en el
  capítulo 9, y los 15 a 17 tratan las excepciones, las clases abstractas y las interfaces. Temas 3 a 12.
- **[Introduction to Programming Using Java, David J. Eck](https://math.hws.edu/javanotes/)** · inglés.
  Libro abierto (Creative Commons) para Java 17, más completo. Interesan el capítulo 5 (objetos, herencia,
  polimorfismo, clases abstractas e interfaces), el 8 (excepciones) y el 10 (colecciones, genéricos y
  streams). Temas 3 a 14.
- **[Learn Java, dev.java](https://dev.java/learn/)** · inglés. Los tutoriales oficiales de Java, al día
  con las últimas versiones. Interesan los apartados
  [Object-Oriented Programming](https://dev.java/learn/language/oop/) y, para lambdas y streams,
  "Generics, Lambda, and Pattern Matching" y "Collections and Streams". Temas 3 a 14.

## Herramientas

- **[Java Tutor](https://pythontutor.com/java.html)** · inglés. Ejecuta tu programa línea a línea y
  dibuja la memoria: las variables, los objetos y las flechas de las referencias, como las figuras del
  temario. Muy útil para ver los alias y qué objeto recibe cada mensaje. Usa Java 8, así que no admite
  lo más nuevo del lenguaje. Temas 3 a 10.
- **[OnlineGDB](https://www.onlinegdb.com/online_java_compiler)** · inglés. Compila y ejecuta Java en el
  navegador, sin instalar nada. Todos los temas.
- **[diagrams.net](https://app.diagrams.net/)** · inglés. Dibuja diagramas UML con el ratón, con
  plantillas de clases. Temas 3 a 11 y 15.
- **[PlantUML](https://plantuml.com/class-diagram)** · inglés. Dibuja diagramas de clases a partir de
  un texto, que se puede guardar junto al código. Temas 3 a 11 y 15.

## Cursos

- **[Java Programming, Universidad de Helsinki](https://java-programming.mooc.fi/)** · inglés. Curso
  completo y gratuito, con muchos ejercicios que se corrigen solos. Ya no se actualiza, pero sigue
  abierto y sin registro. La segunda parte trata los objetos, las interfaces, `Comparable`, los mapas,
  las lambdas y los streams. Todos los temas.
