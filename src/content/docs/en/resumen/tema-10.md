---
title: 'Topic 10. Polymorphism'
description: Summary of topic 10 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '10. Polymorphism'
  order: 10
---

## Two types

- [[tipo-estatico-y-dinamico|Static and dynamic type]]: in `Tool t = new PowerTool(…)`, the static type is the variable's (`Tool`) and the dynamic type, the object's (`PowerTool`).
- The compiler only lets you send the messages of the static type: `t.service()` does not compile.
- A subclass variable cannot point to a superclass object.

## What runs

- [[enlace-dinamico|Dynamic binding]]: the static type decides what can be asked; the dynamic type, which method runs. If the subclass overrides it, its version.
- [[polimorfismo|Polymorphism]]: the same message gives different results depending on the object. A list of `Tool` holds objects of any subclass, and a new class does not force changes in the loop.
- An `Object` variable can point to any object; that is why `println` writes anything with its `toString`.

## Back to the subclass

- [[instanceof|instanceof]]: `t instanceof PowerTool` is `true` if the object is of that class or a subclass; `false` with `null`.
- Cast `(PowerTool) t`: it compiles, and if the object is not one, `ClassCastException` at run time. Between unrelated classes, it does not compile.
- Since Java 16: `if (t instanceof PowerTool p) { p.service(); }`.
- [[evitar-instanceof|Avoiding instanceof]]: a chain of questions about the class is replaced by a method each subclass overrides.

## At compile time

- [[sobrecarga-al-compilar|Overloading is decided at compile time]], with the static type of the arguments. Overriding, at run time, with the object.
- Attributes and `static` methods are not polymorphic.

## Substitution

- [[principio-de-sustitucion|Substitution principle]]: the subclass must work wherever the superclass is expected. When overriding, it demands no more and gives no less.

## Common mistakes

- Calling a subclass method from a superclass variable.
- Casting without checking with `instanceof` first.
- Expecting overloading to be chosen by the object's class.
- Filling the program with `instanceof` instead of overriding a method.
