---
title: 'Tema 3. Clases y objetos'
description: Resumen del tema 3 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '3. Clases y objetos'
  order: 3
---

## La clase

- Una clase por archivo, con el nombre de la clase. Las clases de un programa van en la misma carpeta: `javac *.java`.
- [[atributo|Atributos]]: las variables de cada objeto, declaradas fuera de los métodos. Duran lo que dura el objeto.
- [[metodo-de-instancia|Métodos de instancia]]: sin `static`. Trabajan sobre el objeto al que se le piden y usan sus atributos sin recibirlos.

## Los objetos

- [[crear-un-objeto|Crear un objeto]]: `new Cancion(…)` crea el objeto y devuelve una referencia.
- Los atributos de un objeto nuevo empiezan a `0`, `false` o `null`.
- Enviar un mensaje: `c.reproducir()`. A `null` no se le puede enviar: `NullPointerException`.

## Constructores

- [[constructor|Constructor]]: se llama como la clase, sin tipo de retorno, y se ejecuta con `new`.
- Se pueden sobrecargar; uno puede llamar a otro con `this(…)` en su primera línea.
- [[constructor-por-defecto|Constructor por defecto]]: solo existe si la clase no tiene ninguno.
- [[this|this]]: el objeto que está trabajando. `this.titulo = titulo;` cuando el parámetro tapa al atributo.
- `toString()`, con `public`: el objeto en texto. `println` y `+` lo usan solos (tema 9).

## UML y Java

- [[de-uml-a-java|De UML a Java]]: la caja es la clase; `titulo: String`, un atributo; `minutos(): double`, un método; la operación con el nombre de la clase, un constructor.

## Referencias

- Una variable de objeto guarda una referencia. `b = a` hace dos alias del mismo objeto.
- `==` entre objetos: ¿es el mismo objeto? Dos objetos con los mismos datos dan `false`.
- Un método que recibe un objeto trabaja sobre el mismo objeto que quien llama.

## String

- `String` es una clase. [[comparar-textos|Comparar textos]]: `equals` (mismos caracteres), `equalsIgnoreCase` y `compareTo` (orden por códigos: alfabético solo en minúsculas y sin tildes). `==` no.
- [[string-inmutable|Los textos no cambian]]: `toUpperCase`, `trim`, `replace` y `substring` devuelven un texto nuevo.

## Errores típicos

- `titulo = titulo;` en el constructor, sin `this`.
- `new Cancion()` después de escribir un constructor con parámetros.
- Poner `void` a un constructor.
- Creer que `b = a` copia el objeto.
- Comparar textos con `==`.
- `s.toUpperCase();` sin guardar el resultado.
