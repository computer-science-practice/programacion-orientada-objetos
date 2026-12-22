---
title: 'Topic 5. What belongs to the class'
description: Summary of topic 5 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '5. What belongs to the class'
  order: 5
---

## static

- [[atributo-de-clase|Class attribute]]: with `static`, just one for the whole class, shared by all the objects. The others are instance attributes.
- [[metodo-de-clase|Class method]]: with `static`, called with the class name. It uses `static` attributes, but not instance ones or `this`.
- `Math`: `max`, `abs`, `sqrt`, `pow` and `PI`, all `static`.
- [[cabecera-de-main|The header of main]]: `public` (the virtual machine calls it), `static` (no objects yet), `void` and `String[] args` (whatever is written after the program's name).

## final

- [[final|final]]: gets a value once. A `final` attribute is set in its declaration or in the constructor.
- On a reference, it fixes the reference, not the object: the elements of a `final` array can be changed.
- [[constante|Constant]]: `static final`, in capitals: `MAX_OPEN_ORDERS`.
- [[objeto-inmutable|Immutable object]]: `private final` attributes, no setters; the operations return new objects. Shared without copies.

## Enumerations

- [[enumeracion|Enumeration]]: `enum Size { SMALL, MEDIUM, LARGE }`. Only those values (or `null`); compared with `==`.
- `ordinal()` (position from 0), `values()` (all, in order) and, when written, its name.
- [[enumeracion-con-atributos|With attributes]]: `SMALL(250, 0), …;` with attributes, a non-public constructor and methods.

## In UML

- `static`, underlined; `final`, `{readOnly}`; an enumeration, `<<enumeration>>` with its values.

## Common mistakes

- Using an instance attribute from `main` (or from another `static` method).
- Forgetting `static` on a shared counter, or putting it on a value of each object.
- Believing a `final` array cannot be changed.
- Storing with `int` or `String` what should be an enumeration.
