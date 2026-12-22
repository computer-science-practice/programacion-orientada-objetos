---
title: 'Topic 7. Aggregation, composition and association classes'
description: Summary of topic 7 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '7. Aggregation and composition'
  order: 7
---

## A whole and its parts

- [[agregacion|Aggregation]] (hollow diamond on the whole): the parts exist on their own, are shared and outlive the whole. In Java, like an association: the whole stores references that reach it from outside.
- [[composicion|Composition]] (filled diamond): each part belongs to a single whole and disappears with it. In Java, the whole creates its parts with the data it receives and does not hand them out.

## Copying

- [[copiar-un-todo|Copying a composite object]]: copying the references is a shallow copy, fine for an aggregation. A composition needs a deep copy: new parts, one by one.
- With immutable parts, a new array pointing to the same parts is enough. The array is never shared.

## Association classes

- [[clase-asociativa|Association class]]: an association with data belonging to the pair. In Java, an ordinary class that points to both ends; you navigate through it.
- It allows one object per pair. If a pair can repeat, it is drawn as an ordinary class with two associations.

## Choosing

- [[elegir-la-relacion|Choosing the relationship]]: whole and parts? Shared parts or parts that live alone? Parts of a single whole? Data of the pair?
- When in doubt between association and aggregation, association.

## Common mistakes

- In a composition, receiving ready-made parts or returning them with a public getter.
- Copying the array of parts with `lines = other.lines`.
- Putting the pair's data in one of the ends.
