---
title: 'Topic 6. Associations'
description: Summary of topic 6 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '6. Associations'
  order: 6
---

## The diagram

- From Database Design: [[diseno-bases-datos/relacion|association]], [[diseno-bases-datos/multiplicidad|multiplicity]] (`1`, `0..1`, `*`) and [[diseno-bases-datos/papel-en-una-relacion|role]].
- Here the diagram is turned into Java classes, not tables.

## In Java

- [[asociacion|Association]]: an attribute with a reference to the other object, named after the role. No identifiers or keys.
- [[navegabilidad|Navigability]]: an open arrowhead towards the class you reach. Each navigable direction is an attribute; only those needed are added.
- [[multiplicidad-en-java|Multiplicity]]: `1`, a reference that is never `null`, asked for in the constructor; `0..1`, may be `null` and is checked before use; `*`, an array with a counter (a list from topic 8).
- A reflexive association is an attribute of the class's own type.

## Both ways

- [[asociacion-bidireccional|Two-way association]]: each class stores the other and they have to agree. A single method updates both sides, like `Pet`'s constructor with `owner.addPet(this)`.

## Working together

- [[delegacion|Delegation]]: each task in the class that has the data; if something is missing, it asks. `luna.contactPhone()` is better than `luna.getOwner().getPhone()`.
- [[dependencia|Dependency]]: a class uses another as a parameter, local variable or return type, without storing it. Dashed line with an arrow.

## Common mistakes

- Using a `0..1` reference without checking whether it is `null`.
- Updating only one side of a two-way association.
- Drawing the navigability arrow the wrong way round.
- Drawing an association when the class only receives the other object as a parameter.
- Long chains of `get` that force you to know how other classes are built.
