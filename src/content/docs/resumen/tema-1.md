---
title: 'Tema 1. Por qué objetos'
description: Resumen del tema 1 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '1. Por qué objetos'
  order: 1
---

## Dos paradigmas

- [[paradigma-de-programacion|Paradigma de programación]]: una manera de repartir un programa en piezas.
- Programación estructurada o procedimental (la de C): datos en estructuras, funciones aparte que los reciben y los cambian.
- Sus problemas en programas grandes: cualquier función puede tocar cualquier dato, y un cambio obliga a revisar muchas funciones.
- [[programacion-orientada-a-objetos|Programación orientada a objetos]]: cada objeto junta sus datos con las operaciones que los usan. Dentro siguen los bucles, condicionales y funciones.

## Objetos

- [[objeto|Objeto]]: datos, comportamiento e identidad.
- [[estado-de-un-objeto|Estado]]: los valores de sus datos en un momento dado. En un buen diseño solo cambia por su propio comportamiento, y el comportamiento depende de él.
- [[identidad-de-un-objeto|Identidad]]: dos objetos con el mismo estado siguen siendo dos objetos.
- [[mensaje|Mensaje]]: lo que un objeto pide a otro. Quien lo envía solo sabe qué mensajes entiende el otro, no cómo los cumple.

## Clases

- [[clase|Clase]]: qué datos (atributos) y qué comportamiento (operaciones) tiene cada objeto de un tipo, sin valores concretos.
- [[instancia|Instancia]]: cada objeto de una clase, con sus propios valores.
- En UML, una clase es una caja con nombre, atributos y operaciones. Un objeto se escribe `nombre: Clase`, subrayado, con el valor de cada atributo.

## Encontrar las clases

- [[identificar-las-clases|Método]]: los sustantivos del enunciado son candidatos; se descartan los que solo son un dato de otra clase; los verbos dan las operaciones; se comprueba con un caso concreto.
- Cada clase, con una responsabilidad clara.
- [[abstraccion|Abstracción]]: quedarse con lo que importa para el problema. Depende del problema: no hay una única buena.

## Lo que se gana

- Cada dato tiene un responsable, así que un error está en una sola clase.
- Los cambios se quedan dentro de la clase.
- Las clases se reutilizan y tienen los nombres del problema.

## Errores típicos

- Hacer una clase de cada sustantivo, aunque solo sea un dato.
- Confundir la clase con uno de sus objetos.
- Cambiar desde fuera los datos de otro objeto en lugar de enviarle un mensaje.
- Pensar que dos objetos con los mismos valores son el mismo objeto.
