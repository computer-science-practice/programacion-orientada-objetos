---
title: 'Tema 12. Excepciones'
description: Resumen del tema 12 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '12. Excepciones'
  order: 12
---

## Qué son

- [[excepcion|Excepción]]: objeto que se crea cuando algo sale mal al ejecutar. Sin capturar, el programa se detiene y escribe la clase, el mensaje y las líneas `at`.
- [[propagacion-de-excepciones|Propagación]]: sube por la pila de llamadas, cerrando cada método, hasta que alguien la captura.

## Capturar

- [[try-catch|try y catch]]: si el `try` falla, se salta el resto y se ejecuta el primer `catch` que encaja (clase o superclase). `e.getMessage()`.
- Subclases antes que superclases. `catch (A | B e)` para varias.
- Nunca un `catch` vacío.
- [[finally|finally]]: se ejecuta siempre, también con `return` o si la excepción sigue subiendo.

## Lanzar

- [[lanzar-excepcion|Lanzar]]: `throw new IllegalArgumentException("…")`. Termina el método; en un constructor, el objeto no se crea. Comprobar antes de cambiar nada.
- `IllegalArgumentException` (parámetro no válido), `IllegalStateException` (el objeto no puede ahora), `UnsupportedOperationException` (no hace esa operación).

## Comprobadas

- [[excepcion-comprobada|Comprobadas]]: subclases de `Exception` que no son `RuntimeException`. Hay que capturarlas o declarar `throws` en la cabecera. Las de `RuntimeException`, no.
- `throw` lanza; `throws` avisa.
- [[excepcion-propia|Excepción propia]]: `class X extends Exception` (o `RuntimeException`) con un constructor que llama a `super(mensaje)`.

## Cuándo

- [[cuando-usar-excepciones|Cuándo usarlas]]: precondición incumplida, no comprobada; uso normal, valor de vuelta; problema ajeno, comprobada. Capturar solo donde se pueda hacer algo.
- `assert` solo funciona con `java -ea`.

## Errores típicos

- Un `catch` vacío.
- Comprobar después de cambiar el objeto.
- Confundir `throw` y `throws`.
- Usar excepciones para salir de un bucle.
