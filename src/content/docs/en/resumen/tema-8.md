---
title: 'Topic 8. Collections and generics'
description: Summary of topic 8 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '8. Collections and generics'
  order: 8
---

## Lists

- [[lista|ArrayList]]: grows on its own, with order, positions and duplicates. `add`, `add(i, x)`, `get`, `set`, `remove(i)` or `remove(x)`, `size`, `isEmpty`, `contains`, `indexOf`, `clear`. Imported from `java.util`.
- Prints properly with `println` and is traversed with for-each.

## Generics

- [[tipo-generico|Generic type]]: `ArrayList<String>`. The compiler checks what goes in and knows the type of what comes out. `new ArrayList<>()`.
- [[clase-envoltorio|Wrapper classes]]: `Integer`, `Double`, `Boolean`, `Character`… because generics do not accept primitives. Java converts on its own.
- [[clase-generica|Generic classes of your own]]: `class Pair<A, B>`; generic methods, `static <T> T last(ArrayList<T> l)`. In UML, a dashed box in the corner.

## Searching and removing

- [[buscar-en-una-coleccion|Searching]]: `contains`, `indexOf` and `remove(x)` use `equals`. Without an `equals` of its own, they only find the same object (topic 9).
- [[iterador|Iterator]]: `hasNext`, `next` and `remove`. To delete while traversing; or with indexes from the end.

## Maps and sets

- [[mapa|Map]]: key-value pairs. `put`, `get` (`null` if missing), `getOrDefault`, `containsKey`, `keySet`, `values`. `HashMap` unordered, `TreeMap` by key, `LinkedHashMap` by arrival.
- [[conjunto|Set]]: no duplicates or positions; `add` gives `false` if it was already there. `HashSet`, `TreeSet`, `LinkedHashSet`.
- [[elegir-una-coleccion|Choosing]]: a sequence, `ArrayList`; is it there?, `HashSet`; by key, `HashMap`; fixed size or many numbers, an array.

## In associations

- [[lista-en-una-asociacion|List in an association]]: `*` with an `ArrayList`, no maximum. A copy is returned, `new ArrayList<>(list)`. It is not drawn in the diagram.

## Common mistakes

- `ArrayList<int>`: does not compile.
- `remove(1)` on a list of `Integer` removes position 1.
- Comparing `Integer` values with `==`.
- Removing inside a for-each: `ConcurrentModificationException`, or skipped elements.
- Expecting an order in a `HashMap` or `HashSet`.
- Storing in an `int` the `get` of a key that is not there.
