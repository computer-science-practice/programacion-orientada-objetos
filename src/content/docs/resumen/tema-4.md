---
title: 'Tema 4. Encapsulación'
description: Resumen del tema 4 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '4. Encapsulación'
  order: 4
---

## Visibilidad

- [[visibilidad|Visibilidad]]: `private` (`-`, la propia clase), sin nada (`~`, el paquete), `protected` (`#`, paquete y subclases) y `public` (`+`, todos).
- Usar algo privado desde otra clase no compila.
- Es por clase, no por objeto: un método puede usar los atributos privados de otro objeto de su clase.

## Encapsular

- [[encapsulacion|Encapsulación]]: atributos privados y métodos públicos que los usan bien. Solo el objeto cambia sus datos.
- [[interfaz-publica|Interfaz pública]]: los constructores y métodos públicos. Lo único de lo que depende quien usa la clase; debe hablar del problema.
- [[getter-y-setter|Consultores y modificadores]]: `getX()` (o `isX()` si es `boolean`) y `setX(…)`. Solo los que hagan falta, y los modificadores comprobando las reglas.

## Invariantes

- [[invariante-de-clase|Invariante de clase]]: una regla que cumple siempre todo objeto. El constructor la establece y cada método público la mantiene.
- Ante un dato que la rompería, hasta el tema 12: no hacer nada y devolver `false`, o ajustar al valor válido más cercano.

## Ventajas

- [[representacion-oculta|Cambiar la representación]] sin cambiar la interfaz pública: ninguna otra clase se entera.
- [[copia-defensiva|Copia defensiva]]: un atributo privado protege la variable, no el vector al que apunta. Se devuelve y se guarda una copia. Con objetos que no cambian, como `String`, no hace falta.

## Paquetes

- [[paquete|Paquete]]: un grupo de clases en una carpeta. `package comedor;` en la primera línea; `import java.util.Arrays;` para usar clases de otro. `java.lang` no se importa.

## En UML

- `-`, `~`, `#` y `+` delante de cada atributo y operación. Lo normal: atributos privados y operaciones públicas.

## Errores típicos

- Un *getter* y un *setter* sin comprobaciones para cada atributo.
- Comprobar la regla en los métodos pero no en el constructor.
- Devolver la referencia a un vector privado.
- Creer que `private` impide a otro objeto de la misma clase usar el atributo.
