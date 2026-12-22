---
title: 'Topic 12. Exceptions'
description: Summary of topic 12 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '12. Exceptions'
  order: 12
---

## What they are

- [[excepcion|Exception]]: an object created when something goes wrong at run time. Uncaught, the program stops and prints the class, the message and the `at` lines.
- [[propagacion-de-excepciones|Propagation]]: it goes up the call stack, closing each method, until someone catches it.

## Catching

- [[try-catch|try and catch]]: if the `try` fails, the rest is skipped and the first `catch` that fits (class or superclass) runs. `e.getMessage()`.
- Subclasses before superclasses. `catch (A | B e)` for several.
- Never an empty `catch`.
- [[finally|finally]]: always runs, also with `return` or if the exception keeps going up.

## Throwing

- [[lanzar-excepcion|Throwing]]: `throw new IllegalArgumentException("…")`. It ends the method; in a constructor, the object is not created. Check before changing anything.
- `IllegalArgumentException` (invalid parameter), `IllegalStateException` (the object cannot right now), `UnsupportedOperationException` (it does not do that operation).

## Checked

- [[excepcion-comprobada|Checked]]: subclasses of `Exception` that are not `RuntimeException`. They must be caught or declared with `throws` in the header. `RuntimeException` ones, no.
- `throw` throws; `throws` warns.
- [[excepcion-propia|Custom exception]]: `class X extends Exception` (or `RuntimeException`) with a constructor that calls `super(message)`.

## When

- [[cuando-usar-excepciones|When to use them]]: broken precondition, unchecked; normal use, return value; outside problem, checked. Only catch where something can be done.
- `assert` only works with `java -ea`.

## Common mistakes

- An empty `catch`.
- Checking after changing the object.
- Confusing `throw` and `throws`.
- Using exceptions to leave a loop.
