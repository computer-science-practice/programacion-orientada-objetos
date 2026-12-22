---
title: Resources
description: How to install Java to program, and external resources for Object-Oriented Design and Programming.
sidebar:
  order: 0
tableOfContents: false
---

This site does not run Java: to really program you need it on your own computer. This page explains
how, followed by videos, open notes, tools and courses from outside this site that are useful for the
subject. All of them are free. Each one shows its language and the topics it helps with most.

## Programming on your computer

1. **Install Java.** [Eclipse Temurin](https://adoptium.net/temurin/releases/) · English. A free and
   open Java distribution. Choose version 21 (or newer) and your system's installer. To check it, open a
   terminal and type `java -version`.
2. **Compile and run.** With a single-file program, `java Program.java` compiles and runs it in one
   step. With several files, `javac *.java` and then `java` and the name of the class that has `main`
   (topic 2).
3. **Use a programming environment** once the program has several classes. Any of these will do:
   - **[IntelliJ IDEA](https://www.jetbrains.com/idea/download/)** · English. It has a free version with
     everything for Java, JUnit included. It flags errors as you type.
   - **[Visual Studio Code with Java](https://code.visualstudio.com/docs/java/java-tutorial)** · English.
     A light editor, with the Java extensions explained in the link.
   - **[BlueJ](https://www.bluej.org/)** · English. A simple environment designed for learning objects:
     it draws the classes as a diagram and lets you create objects and send them messages with the mouse.
     Topics 3 to 11.
4. **For testing (topic 13)**, environments add JUnit by themselves. From the terminal, all you need is
   the [JUnit launcher](https://repo1.maven.org/maven2/org/junit/platform/junit-platform-console-standalone/),
   a single `.jar` file (pick the folder of the highest version). The
   [JUnit guide](https://docs.junit.org/) · English, explains everything; the current version, JUnit 6,
   is written the same way as the one in the lessons.

## Videos

- **[Curso Java desde cero, Píldoras Informáticas](https://www.youtube.com/playlist?list=PLU8oAlHdN5BktAXdEVCLUYzvDyqRQJ2lk)**
  · Spanish. A very long course recorded in 2014, with an old version of Java, but with the ideas
  explained slowly. Videos 27 to 54 are the useful ones (classes, constructors, `static`, inheritance,
  polymorphism, abstract classes and interfaces), plus collections, from 179 on. Graphical applications
  are outside this subject. Topics 3 to 11.

## Open notes and books

- **[Programación Orientada a Objetos con Java, CATEDU](https://libros.catedu.es/books/programacion-orientada-a-objetos-java)**
  · Spanish. An open book (Creative Commons) from the Aragonese Centre for Educational Technologies. The
  chapter "Introducción a la POO" goes through classes, constructors, `static`, encapsulation,
  inheritance, polymorphism, interfaces and abstract classes with short examples. Topics 3 to 11.
- **[Think Java, Allen B. Downey and Chris Mayfield](https://greenteapress.com/wp/think-java-2e/)** ·
  English. An open book (Creative Commons) to read online or as a PDF. Objects arrive in chapter 9, and
  chapters 15 to 17 cover exceptions, abstract classes and interfaces. Topics 3 to 12.
- **[Introduction to Programming Using Java, David J. Eck](https://math.hws.edu/javanotes/)** · English.
  An open book (Creative Commons) for Java 17, more complete. Chapter 5 (objects, inheritance,
  polymorphism, abstract classes and interfaces), 8 (exceptions) and 10 (collections, generics and
  streams) are the useful ones. Topics 3 to 14.
- **[Learn Java, dev.java](https://dev.java/learn/)** · English. The official Java tutorials, up to date
  with the latest versions. See the sections
  [Object-Oriented Programming](https://dev.java/learn/language/oop/) and, for lambdas and streams,
  "Generics, Lambda, and Pattern Matching" and "Collections and Streams". Topics 3 to 14.

## Tools

- **[Java Tutor](https://pythontutor.com/java.html)** · English. Runs your program line by line and
  draws the memory: variables, objects and the reference arrows, like the figures in the lessons. Very
  useful to see aliases and which object receives each message. It uses Java 8, so it does not accept
  the newest parts of the language. Topics 3 to 10.
- **[OnlineGDB](https://www.onlinegdb.com/online_java_compiler)** · English. Compiles and runs Java in
  the browser, without installing anything. All topics.
- **[diagrams.net](https://app.diagrams.net/)** · English. Draws UML diagrams with the mouse, with class
  templates. Topics 3 to 11 and 15.
- **[PlantUML](https://plantuml.com/class-diagram)** · English. Draws class diagrams from a text, which
  can be kept next to the code. Topics 3 to 11 and 15.

## Courses

- **[Java Programming, University of Helsinki](https://java-programming.mooc.fi/)** · English. A
  complete, free course with many exercises that are marked automatically. It is no longer updated, but
  it is still open and needs no registration. The second part covers objects, interfaces, `Comparable`,
  maps, lambdas and streams. All topics.
