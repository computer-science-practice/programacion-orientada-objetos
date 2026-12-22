---
title: 'Tema 11. Clases abstractas e interfaces'
description: Resumen del tema 11 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '11. Clases abstractas e interfaces'
  order: 11
---

## Clases abstractas

- [[clase-abstracta|Clase abstracta]]: `public abstract class Herramienta`. No se puede hacer `new`, pero tiene constructor y sirve como tipo.
- [[metodo-abstracto|Método abstracto]]: `public abstract int fianza();`, sin cuerpo. Cada subclase lo escribe, o también es abstracta.
- Un método normal puede llamar a uno abstracto: el enlace dinámico elige el de la subclase.
- Con un método abstracto, la clase es abstracta. No puede ser `private`, `static` ni `final`.
- UML: nombre y métodos abstractos en cursiva, o `{abstract}`.

## Interfaces

- [[interfaz|Interfaz]]: `interface Prestable { boolean prestar(); … }`. Métodos `public` y `abstract` sin escribirlo; sin atributos, solo constantes; sin `new`.
- `class Libro implements Prestable`: escribe todos los métodos, y con `public`.
- Una superclase, varias interfaces: `class A extends B implements C, D`.
- UML: `<<interface>>` y realización, línea discontinua con triángulo vacío.
- [[interfaz-como-tipo|Una interfaz como tipo]]: una variable `Prestable` acepta cualquier clase que la implemente. `List`, `Map` y `Set` son interfaces: `List<String> l = new ArrayList<>();`.
- `List.of(…)` no se puede cambiar: `add` da `UnsupportedOperationException`.
- [[metodo-default|Método por defecto]]: `default` con código en la interfaz. Dos interfaces con el mismo `default`: la clase escribe el suyo.

## Ordenar

- [[comparable|Comparable]]: `compareTo(otro)` negativo, cero o positivo. Orden natural; lo usan `Collections.sort`, `TreeSet` y `TreeMap`.
- [[comparator|Comparator]]: `compare(a, b)` en una clase aparte, para otro orden. `lista.sort(new PorAutor())`.
- En un `TreeSet`, lo que el comparador da como igual es el mismo elemento.

## Cuál elegir

- [[abstracta-o-interfaz|¿Clase abstracta o interfaz?]]: abstracta para una familia que comparte atributos y código; interfaz para una capacidad de clases sin relación.

## Errores típicos

- Hacer `new` de una clase abstracta o de una interfaz.
- Olvidar un método abstracto en la subclase.
- Escribir sin `public` los métodos de una interfaz.
- Ordenar con `Collections.sort` una lista de objetos que no son `Comparable`.
