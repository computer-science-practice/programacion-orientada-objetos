---
title: 'Tema 2. De C a Java'
description: Resumen del tema 2 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '2. De C a Java'
  order: 2
---

## El programa

- [[programa-en-java|Programa en Java]]: todo va dentro de una clase. Empieza en `public static void main(String[] args)`, que por ahora es una fórmula fija.
- Se escribe con `System.out.println` (con salto de línea) o `System.out.print`.
- [[maquina-virtual-de-java|Máquina virtual]]: `javac` compila a bytecode (`.class`) y `java` lo ejecuta en cualquier sistema.

## Tipos

- [[tipo-primitivo|Tipos primitivos]]: `int`, `long`, `double`, `boolean`, `char` (y `byte`, `short`, `float`), con tamaño fijo. Las operaciones, como en C: `7 / 2` vale `3`.
- Las condiciones son `boolean`; una variable local sin valor no se puede leer.
- [[conversion-entre-tipos|Conversión]]: automática hacia un tipo más amplio (`int` a `double`); al revés, con `(int)`, que trunca.

## Textos

- [[string|String]]: el tipo de los textos. `+` concatena, de izquierda a derecha: `"a" + 1 + 2` da `"a12"` y `1 + 2 + "a"` da `"3a"`.
- `length()` y `charAt(i)`, desde 0.
- Dos textos no se comparan con `==` (tema 3).

## Vectores

- [[vector-en-java|Vectores]]: `new double[7]` o `{28.5, 31.0}`. Saben su tamaño, `v.length`, y empiezan a `0`, `0.0`, `false` o `null`.
- Salirse de los límites detiene el programa con un error.
- Matrices: `new int[3][4]`, con `m.length` filas y `m[0].length` columnas.
- [[bucle-for-each|for-each]]: `for (double t : v)` recorre los valores, sin la posición. No sirve para cambiar elementos.

## Métodos

- [[metodo|Método]]: una función de Java, siempre dentro de una clase y sin prototipos. Hasta el tema 3, con `static`.
- Los parámetros primitivos se pasan por valor.
- [[sobrecarga|Sobrecarga]]: mismo nombre con parámetros distintos. El tipo de lo que devuelve no basta.

## Referencias

- [[referencia|Referencia]]: lo que guarda una variable de vector, de `String` o de una clase. Como un puntero, sin aritmética.
- [[alias|Alias]]: `b = a` copia la referencia, no el vector; `==` compara si es el mismo vector.
- Un método que recibe un vector puede cambiar sus elementos, pero no a qué apunta la variable de quien llama.
- [[null|null]]: una referencia que no apunta a nada. Usarla da `NullPointerException`.
- [[recolector-de-basura|Recolector de basura]]: libera lo que ya no tiene referencias. No hay `free`.

## Errores típicos

- `if (n)` con un `int`, o leer una variable sin valor: no compila.
- `int n = 2.5;` no compila; `(int) 2.9` vale 2, no 3.
- `"Total: " + 3 + 4` da `"Total: 34"`.
- `v.length()` con paréntesis en un vector, o leer `v[v.length]`.
- Pensar que `b = a` copia el vector.
- Escribir un vector con `println` y esperar ver sus valores.
