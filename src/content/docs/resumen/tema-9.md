---
title: 'Tema 9. Herencia'
description: Resumen del tema 9 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '9. Herencia'
  order: 9
---

## Heredar

- [[herencia|Herencia]]: `class HerramientaElectrica extends Herramienta`. La subclase tiene todo lo de la superclase y añade lo suyo. Relación "es un"; en UML, triángulo vacío hacia la superclase.
- Una sola superclase por clase.
- [[constructor-de-una-subclase|Constructor de una subclase]]: no se heredan. Empieza con `super(…)`; si no, Java pone `super()`, y si no existe, no compila.
- [[protected|protected]] (`#`): visible para las subclases y el paquete. Los atributos, mejor `private` con métodos.

## Sobrescribir

- [[sobrescritura|Sobrescribir]]: misma cabecera en la subclase. `super.metodo()` usa la versión de arriba. `@Override` comprueba que de verdad sobrescribe.
- Sobrecargar es otra cosa: mismo nombre, parámetros distintos.
- No se puede sobrescribir con menos visibilidad.

## Object

- [[clase-object|Object]]: superclase de todas. `toString` (por defecto `Clase@código`), `equals` (por defecto `==`) y `hashCode`.
- [[equals-y-hashcode|equals y hashCode]]: para objetos que son un valor, `equals(Object o)` compara los datos; iguales con `equals`, mismo `hashCode`. Para objetos con identidad, el de `Object`.
- `instanceof` y la conversión `(Precio) o`, con detalle en el tema 10.

## final

- [[final-en-la-herencia|final]]: una clase `final` no tiene subclases; un método `final` no se sobrescribe.

## Cuándo

- [[cuando-heredar|Cuándo heredar]]: si "es un" de verdad y sirve donde sirve la superclase. Para reutilizar código, mejor un objeto dentro (composición).

## Errores típicos

- Olvidar `super(…)` cuando la superclase no tiene constructor sin parámetros.
- Usar en la subclase un atributo `private` de la superclase.
- Cambiar los parámetros al sobrescribir, o escribir `equals(Precio p)`.
- Sobrescribir `equals` sin `hashCode`.
- Heredar solo para reutilizar métodos.
