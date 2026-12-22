---
title: 'Topic 14. Lambdas and streams'
description: Summary of topic 14 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '14. Lambdas and streams'
  order: 14
---

## Lambdas

- [[interfaz-funcional|Functional interface]]: a single abstract method. `Comparator`, `Comparable`.
- [[lambda|Lambda]]: `(a, b) -> a.getAuthor().compareTo(b.getAuthor())`. One parameter, no brackets; several lines, braces and `return`.
- [[referencia-a-metodo|Method reference]]: `Book::getAuthor`, `System.out::println`, `Integer::parseInt`.
- `Comparator.comparing(Book::getAuthor).thenComparing(Book::getTitle)`, `.reversed()`.
- [[interfaces-funcionales-de-java|Java's interfaces]]: `Predicate` (test → boolean), `Function` (apply → R), `Consumer` (accept), `Supplier` (get). `forEach`, `removeIf`.
- [[captura-de-variables|Captured variables]]: only locals that do not change.

## Streams

- [[stream|Stream]]: `list.stream().filter(…).map(…).sorted().toList()`. It does not change the collection; it is used once.
- [[operaciones-de-un-stream|Operations]]: intermediate (`filter`, `map`, `sorted`, `distinct`, `limit`) and terminal (`toList`, `count`, `forEach`, `anyMatch`, `allMatch`, `min`, `max`, `findFirst`). Lazy. `mapToInt(…).sum()`.
- [[optional|Optional]]: a value or empty, instead of `null`. `orElse`, `map`, `ifPresent`; `get` only if there is a value.
- [[streams-o-bucles|Stream or loop]]: stream to work things out; loop to change things.

## Common mistakes

- Changing a local variable that a lambda uses.
- Reusing a stream.
- Trying to change the list from `toList()`.
- Calling `get` on an empty `Optional`.
