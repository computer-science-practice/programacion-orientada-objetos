---
title: 'Topic 2. From C to Java'
description: Summary of topic 2 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '2. From C to Java'
  order: 2
---

## The program

- [[programa-en-java|Java program]]: everything goes inside a class. It starts at `public static void main(String[] args)`, a fixed formula for now.
- You write with `System.out.println` (with a new line) or `System.out.print`.
- [[maquina-virtual-de-java|Virtual machine]]: `javac` compiles to bytecode (`.class`) and `java` runs it on any system.

## Types

- [[tipo-primitivo|Primitive types]]: `int`, `long`, `double`, `boolean`, `char` (and `byte`, `short`, `float`), with a fixed size. The operations are as in C: `7 / 2` is `3`.
- Conditions are `boolean`; a local variable without a value cannot be read.
- [[conversion-entre-tipos|Conversion]]: automatic to a wider type (`int` to `double`); the other way, with `(int)`, which truncates.

## Text

- [[string|String]]: the type of text. `+` concatenates, from left to right: `"a" + 1 + 2` gives `"a12"` and `1 + 2 + "a"` gives `"3a"`.
- `length()` and `charAt(i)`, from 0.
- Two texts are not compared with `==` (topic 3).

## Arrays

- [[vector-en-java|Arrays]]: `new double[7]` or `{28.5, 31.0}`. They know their size, `v.length`, and start at `0`, `0.0`, `false` or `null`.
- Going past the bounds stops the program with an error.
- Matrices: `new int[3][4]`, with `m.length` rows and `m[0].length` columns.
- [[bucle-for-each|for-each]]: `for (double t : v)` goes through the values, without the position. It cannot change elements.

## Methods

- [[metodo|Method]]: a Java function, always inside a class and with no prototypes. Until topic 3, with `static`.
- Primitive parameters are passed by value.
- [[sobrecarga|Overloading]]: the same name with different parameters. The return type is not enough.

## References

- [[referencia|Reference]]: what a variable of an array, `String` or class type stores. Like a pointer, without arithmetic.
- [[alias|Alias]]: `b = a` copies the reference, not the array; `==` compares whether it is the same array.
- A method that receives an array can change its elements, but not what the caller's variable points to.
- [[null|null]]: a reference that points to nothing. Using it gives `NullPointerException`.
- [[recolector-de-basura|Garbage collector]]: frees whatever has no references left. There is no `free`.

## Common mistakes

- `if (n)` with an `int`, or reading a variable without a value: it does not compile.
- `int n = 2.5;` does not compile; `(int) 2.9` is 2, not 3.
- `"Total: " + 3 + 4` gives `"Total: 34"`.
- `v.length()` with brackets on an array, or reading `v[v.length]`.
- Thinking `b = a` copies the array.
- Writing an array with `println` and expecting to see its values.
