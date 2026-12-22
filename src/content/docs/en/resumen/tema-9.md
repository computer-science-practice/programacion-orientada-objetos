---
title: 'Topic 9. Inheritance'
description: Summary of topic 9 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '9. Inheritance'
  order: 9
---

## Inheriting

- [[herencia|Inheritance]]: `class PowerTool extends Tool`. The subclass has everything the superclass has and adds its own. "Is a" relationship; in UML, a hollow triangle towards the superclass.
- A single superclass per class.
- [[constructor-de-una-subclase|Subclass constructor]]: not inherited. It starts with `super(…)`; if not, Java adds `super()`, and if that does not exist, it does not compile.
- [[protected|protected]] (`#`): visible to subclasses and the package. Attributes are better `private` with methods.

## Overriding

- [[sobrescritura|Overriding]]: the same header in the subclass. `super.method()` uses the version above. `@Override` checks that it really overrides.
- Overloading is something else: same name, different parameters.
- You cannot override with less visibility.

## Object

- [[clase-object|Object]]: the superclass of all. `toString` (by default `Class@code`), `equals` (by default `==`) and `hashCode`.
- [[equals-y-hashcode|equals and hashCode]]: for objects that are a value, `equals(Object o)` compares the data; equal with `equals`, same `hashCode`. For objects with identity, `Object`'s.
- `instanceof` and the cast `(Price) o`, in detail in topic 10.

## final

- [[final-en-la-herencia|final]]: a `final` class has no subclasses; a `final` method is not overridden.

## When

- [[cuando-heredar|When to inherit]]: if it really "is a" and works wherever the superclass works. To reuse code, better an object inside (composition).

## Common mistakes

- Forgetting `super(…)` when the superclass has no constructor without parameters.
- Using a superclass's `private` attribute in the subclass.
- Changing the parameters when overriding, or writing `equals(Price p)`.
- Overriding `equals` without `hashCode`.
- Inheriting only to reuse methods.
