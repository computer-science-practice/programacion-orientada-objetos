---
title: 'Topic 3. Classes and objects'
description: Summary of topic 3 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '3. Classes and objects'
  order: 3
---

## The class

- One class per file, named after the class. The classes of a program go in the same folder: `javac *.java`.
- [[atributo|Attributes]]: the variables of each object, declared outside the methods. They last as long as the object.
- [[metodo-de-instancia|Instance methods]]: without `static`. They work on the object they are asked of and use its attributes without receiving them.

## Objects

- [[crear-un-objeto|Creating an object]]: `new Song(…)` creates the object and returns a reference.
- The attributes of a new object start at `0`, `false` or `null`.
- Sending a message: `s.play()`. It cannot be sent to `null`: `NullPointerException`.

## Constructors

- [[constructor|Constructor]]: named after the class, with no return type, and run by `new`.
- They can be overloaded; one can call another with `this(…)` on its first line.
- [[constructor-por-defecto|Default constructor]]: it exists only if the class has none.
- [[this|this]]: the object doing the work. `this.title = title;` when the parameter hides the attribute.
- `toString()`, with `public`: the object as text. `println` and `+` use it on their own (topic 9).

## UML and Java

- [[de-uml-a-java|From UML to Java]]: the box is the class; `title: String`, an attribute; `minutes(): double`, a method; the operation named after the class, a constructor.

## References

- An object variable stores a reference. `b = a` makes two aliases of the same object.
- `==` between objects: is it the same object? Two objects with the same data give `false`.
- A method that receives an object works on the same object as the caller.

## String

- `String` is a class. [[comparar-textos|Comparing strings]]: `equals` (same characters), `equalsIgnoreCase` and `compareTo` (order by codes: alphabetical only in lower case and without accents). Not `==`.
- [[string-inmutable|Strings do not change]]: `toUpperCase`, `trim`, `replace` and `substring` return a new text.

## Common mistakes

- `title = title;` in the constructor, without `this`.
- `new Song()` after writing a constructor with parameters.
- Giving a constructor `void`.
- Believing `b = a` copies the object.
- Comparing texts with `==`.
- `s.toUpperCase();` without storing the result.
