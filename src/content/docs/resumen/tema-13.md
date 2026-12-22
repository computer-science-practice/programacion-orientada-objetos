---
title: 'Tema 13. Pruebas unitarias'
description: Resumen del tema 13 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '13. Pruebas unitarias'
  order: 13
---

## Pruebas

- [[prueba-unitaria|Prueba unitaria]]: método que usa una clase y comprueba solo el resultado. Se repiten tras cada cambio y avisan de lo que se rompe.
- [[junit|JUnit]]: clase `MonederoTest`, métodos `@Test` sin parámetros, sin `main`. Un objeto de la clase de pruebas para cada prueba.
- [[asercion|Aserciones]]: `assertEquals(esperado, real)`, `assertTrue`, `assertFalse`, `assertNull`, `assertNotNull`, `assertSame`, `fail`. Con decimales, un margen.

## Escribirlas

- [[preparar-actuar-comprobar|Preparar, actuar, comprobar]]: una cosa por prueba, con un nombre que la diga. Lo común, en `@BeforeEach`. Pruebas independientes.
- [[probar-excepciones|Probar excepciones]]: `try` con `fail` y `catch`, o `assertThrows(X.class, () -> …)`.
- [[elegir-casos-de-prueba|Qué casos]]: normales, valores límite, especiales (cero, vacío, `null`) y los que deben fallar. Solo con la interfaz pública.
- Que pasen todas no demuestra que no haya errores.

## Diseño

- [[desarrollo-guiado-por-pruebas|Desarrollo guiado por pruebas]]: prueba que falla, código que la hace pasar, ordenar, repetir.
- [[codigo-facil-de-probar|Código fácil de probar]]: devolver en lugar de escribir, la lógica separada de la entrada y la salida, una cosa por método.

## Errores típicos

- Cambiar el orden de `esperado` y `real`.
- Comparar decimales sin margen.
- Pruebas que dependen unas de otras.
- Probar cómo se guardan los datos en lugar de lo que hace la clase.
