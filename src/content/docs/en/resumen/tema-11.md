---
title: 'Topic 11. Abstract classes and interfaces'
description: Summary of topic 11 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '11. Abstract classes and interfaces'
  order: 11
---

## Abstract classes

- [[clase-abstracta|Abstract class]]: `public abstract class Tool`. You cannot do `new`, but it has a constructor and works as a type.
- [[metodo-abstracto|Abstract method]]: `public abstract int deposit();`, without a body. Each subclass writes it, or is abstract too.
- An ordinary method can call an abstract one: dynamic binding chooses the subclass's.
- With an abstract method, the class is abstract. It cannot be `private`, `static` or `final`.
- UML: name and abstract methods in italics, or `{abstract}`.

## Interfaces

- [[interfaz|Interface]]: `interface Lendable { boolean lend(); … }`. Methods `public` and `abstract` without writing it; no attributes, only constants; no `new`.
- `class Book implements Lendable`: writes all the methods, and with `public`.
- One superclass, several interfaces: `class A extends B implements C, D`.
- UML: `<<interface>>` and realization, a dashed line with a hollow triangle.
- [[interfaz-como-tipo|An interface as a type]]: a `Lendable` variable accepts any class that implements it. `List`, `Map` and `Set` are interfaces: `List<String> l = new ArrayList<>();`.
- `List.of(…)` cannot be changed: `add` gives `UnsupportedOperationException`.
- [[metodo-default|Default method]]: `default` with code in the interface. Two interfaces with the same `default`: the class writes its own.

## Sorting

- [[comparable|Comparable]]: `compareTo(other)` negative, zero or positive. Natural order; used by `Collections.sort`, `TreeSet` and `TreeMap`.
- [[comparator|Comparator]]: `compare(a, b)` in a separate class, for another order. `list.sort(new ByAuthor())`.
- In a `TreeSet`, what the comparator considers equal is the same element.

## Which one

- [[abstracta-o-interfaz|Abstract class or interface?]]: abstract for a family that shares attributes and code; interface for a capability of unrelated classes.

## Common mistakes

- Doing `new` of an abstract class or an interface.
- Forgetting an abstract method in the subclass.
- Writing an interface's methods without `public`.
- Sorting with `Collections.sort` a list of objects that are not `Comparable`.
