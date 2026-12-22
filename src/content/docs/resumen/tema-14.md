---
title: 'Tema 14. Lambdas y streams'
description: Resumen del tema 14 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '14. Lambdas y streams'
  order: 14
---

## Lambdas

- [[interfaz-funcional|Interfaz funcional]]: un solo método abstracto. `Comparator`, `Comparable`.
- [[lambda|Lambda]]: `(a, b) -> a.getAutor().compareTo(b.getAutor())`. Un parámetro, sin paréntesis; varias líneas, llaves y `return`.
- [[referencia-a-metodo|Referencia a un método]]: `Libro::getAutor`, `System.out::println`, `Integer::parseInt`.
- `Comparator.comparing(Libro::getAutor).thenComparing(Libro::getTitulo)`, `.reversed()`.
- [[interfaces-funcionales-de-java|Interfaces de Java]]: `Predicate` (test → boolean), `Function` (apply → R), `Consumer` (accept), `Supplier` (get). `forEach`, `removeIf`.
- [[captura-de-variables|Variables capturadas]]: solo locales que no cambian.

## Streams

- [[stream|Stream]]: `lista.stream().filter(…).map(…).sorted().toList()`. No cambia la colección; se usa una vez.
- [[operaciones-de-un-stream|Operaciones]]: intermedias (`filter`, `map`, `sorted`, `distinct`, `limit`) y finales (`toList`, `count`, `forEach`, `anyMatch`, `allMatch`, `min`, `max`, `findFirst`). Perezoso. `mapToInt(…).sum()`.
- [[optional|Optional]]: valor o vacío, en lugar de `null`. `orElse`, `map`, `ifPresent`; `get` solo si hay valor.
- [[streams-o-bucles|Stream o bucle]]: stream para calcular; bucle para cambiar cosas.

## Errores típicos

- Cambiar una variable local que usa una lambda.
- Reutilizar un stream.
- Intentar cambiar la lista de `toList()`.
- Llamar a `get` de un `Optional` vacío.
