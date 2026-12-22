---
title: 'Topic 4. Encapsulation'
description: Summary of topic 4 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '4. Encapsulation'
  order: 4
---

## Visibility

- [[visibilidad|Visibility]]: `private` (`-`, its own class), nothing (`~`, the package), `protected` (`#`, package and subclasses) and `public` (`+`, everyone).
- Using something private from another class does not compile.
- It is per class, not per object: a method can use the private attributes of another object of its class.

## Encapsulating

- [[encapsulacion|Encapsulation]]: private attributes and public methods that use them properly. Only the object changes its data.
- [[interfaz-publica|Public interface]]: the public constructors and methods. The only thing the class's users depend on; it should talk about the problem.
- [[getter-y-setter|Getters and setters]]: `getX()` (or `isX()` if it is `boolean`) and `setX(…)`. Only those needed, and setters checking the rules.

## Invariants

- [[invariante-de-clase|Class invariant]]: a rule every object always meets. The constructor establishes it and every public method keeps it.
- Faced with a value that would break it, until topic 12: do nothing and return `false`, or adjust to the nearest valid value.

## Advantages

- [[representacion-oculta|Changing the representation]] without changing the public interface: no other class notices.
- [[copia-defensiva|Defensive copy]]: a private attribute protects the variable, not the array it points to. A copy is returned and stored. With objects that do not change, such as `String`, it is not needed.

## Packages

- [[paquete|Package]]: a group of classes in a folder. `package canteen;` on the first line; `import java.util.Arrays;` to use classes from another. `java.lang` is not imported.

## In UML

- `-`, `~`, `#` and `+` in front of each attribute and operation. The usual: private attributes and public operations.

## Common mistakes

- An unchecked getter and setter for every attribute.
- Checking the rule in the methods but not in the constructor.
- Returning the reference to a private array.
- Believing `private` stops another object of the same class from using the attribute.
