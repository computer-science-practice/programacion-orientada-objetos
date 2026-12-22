---
title: 'Tema 8. Colecciones y genéricos'
description: Resumen del tema 8 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '8. Colecciones y genéricos'
  order: 8
---

## Listas

- [[lista|ArrayList]]: crece sola, con orden, posiciones y repetidos. `add`, `add(i, x)`, `get`, `set`, `remove(i)` o `remove(x)`, `size`, `isEmpty`, `contains`, `indexOf`, `clear`. Se importa de `java.util`.
- Se escribe bien con `println` y se recorre con for-each.

## Genéricos

- [[tipo-generico|Tipo genérico]]: `ArrayList<String>`. El compilador comprueba lo que entra y sabe el tipo de lo que sale. `new ArrayList<>()`.
- [[clase-envoltorio|Clases envoltorio]]: `Integer`, `Double`, `Boolean`, `Character`… porque los genéricos no admiten primitivos. Java convierte solo.
- [[clase-generica|Clases genéricas propias]]: `class Par<A, B>`; métodos genéricos, `static <T> T ultimo(ArrayList<T> l)`. En UML, caja discontinua en la esquina.

## Buscar y borrar

- [[buscar-en-una-coleccion|Buscar]]: `contains`, `indexOf` y `remove(x)` usan `equals`. Sin `equals` propio, solo encuentran el mismo objeto (tema 9).
- [[iterador|Iterador]]: `hasNext`, `next` y `remove`. Para borrar mientras se recorre; o con índices desde el final.

## Mapas y conjuntos

- [[mapa|Mapa]]: parejas clave-valor. `put`, `get` (`null` si no está), `getOrDefault`, `containsKey`, `keySet`, `values`. `HashMap` sin orden, `TreeMap` por clave, `LinkedHashMap` por llegada.
- [[conjunto|Conjunto]]: sin repetidos ni posiciones; `add` da `false` si ya estaba. `HashSet`, `TreeSet`, `LinkedHashSet`.
- [[elegir-una-coleccion|Elegir]]: secuencia, `ArrayList`; ¿está?, `HashSet`; por clave, `HashMap`; tamaño fijo o muchos números, vector.

## En las asociaciones

- [[lista-en-una-asociacion|Lista en una asociación]]: `*` con un `ArrayList`, sin máximo. Se devuelve una copia, `new ArrayList<>(lista)`. En el diagrama no se dibuja.

## Errores típicos

- `ArrayList<int>`: no compila.
- `remove(1)` en una lista de `Integer` quita la posición 1.
- Comparar `Integer` con `==`.
- Borrar dentro de un for-each: `ConcurrentModificationException`, o elementos saltados.
- Esperar un orden en un `HashMap` o un `HashSet`.
- Guardar en un `int` el `get` de una clave que no está.
