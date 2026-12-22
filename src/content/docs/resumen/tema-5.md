---
title: 'Tema 5. Lo que pertenece a la clase'
description: Resumen del tema 5 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '5. Lo que pertenece a la clase'
  order: 5
---

## static

- [[atributo-de-clase|Atributo de clase]]: con `static`, uno solo para toda la clase, compartido por todos los objetos. Los demás son atributos de instancia.
- [[metodo-de-clase|Método de clase]]: con `static`, se llama con el nombre de la clase. Usa atributos `static`, pero no los de instancia ni `this`.
- `Math`: `max`, `abs`, `sqrt`, `pow` y `PI`, todo `static`.
- [[cabecera-de-main|La cabecera de main]]: `public` (la llama la máquina virtual), `static` (aún no hay objetos), `void` y `String[] args` (lo escrito detrás del nombre del programa).

## final

- [[final|final]]: recibe un valor una vez. Un atributo `final` se da en su declaración o en el constructor.
- En una referencia, fija la referencia, no el objeto: los elementos de un vector `final` se pueden cambiar.
- [[constante|Constante]]: `static final`, en mayúsculas: `MAX_PEDIDOS_ABIERTOS`.
- [[objeto-inmutable|Objeto inmutable]]: atributos `private final`, sin modificadores; las operaciones devuelven objetos nuevos. Se comparte sin copias.

## Enumeraciones

- [[enumeracion|Enumeración]]: `enum Tamano { PEQUENO, MEDIANO, GRANDE }`. Solo esos valores (o `null`); se comparan con `==`.
- `ordinal()` (posición desde 0), `values()` (todos, en orden) y, al escribirla, su nombre.
- [[enumeracion-con-atributos|Con atributos]]: `PEQUENO(250, 0), …;` con atributos, un constructor no público y métodos.

## En UML

- `static`, subrayado; `final`, `{readOnly}`; una enumeración, `<<enumeration>>` con sus valores.

## Errores típicos

- Usar un atributo de instancia desde `main` (o desde otro método `static`).
- Olvidar `static` en un contador compartido, o ponerlo en un dato de cada objeto.
- Creer que un vector `final` no se puede cambiar.
- Guardar con `int` o `String` lo que debería ser una enumeración.
