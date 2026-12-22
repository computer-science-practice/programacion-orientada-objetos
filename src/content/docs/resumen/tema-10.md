---
title: 'Tema 10. Polimorfismo'
description: Resumen del tema 10 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '10. Polimorfismo'
  order: 10
---

## Dos tipos

- [[tipo-estatico-y-dinamico|Tipo estático y dinámico]]: en `Herramienta h = new HerramientaElectrica(…)`, el estático es el de la variable (`Herramienta`) y el dinámico, el del objeto (`HerramientaElectrica`).
- El compilador solo deja enviar los mensajes del tipo estático: `h.revisar()` no compila.
- Una variable de la subclase no puede apuntar a un objeto de la superclase.

## Qué se ejecuta

- [[enlace-dinamico|Enlace dinámico]]: el tipo estático decide qué se puede pedir; el dinámico, qué método se ejecuta. Si la subclase lo sobrescribe, su versión.
- [[polimorfismo|Polimorfismo]]: el mismo mensaje da resultados distintos según el objeto. Una lista de `Herramienta` guarda objetos de cualquier subclase, y una clase nueva no obliga a cambiar el bucle.
- Una variable `Object` puede apuntar a cualquier objeto; por eso `println` escribe cualquier cosa con su `toString`.

## Volver a la subclase

- [[instanceof|instanceof]]: `h instanceof HerramientaElectrica` es `true` si el objeto es de esa clase o de una subclase; `false` con `null`.
- Conversión `(HerramientaElectrica) h`: compila, y si el objeto no lo es, `ClassCastException` al ejecutar. Entre clases sin relación, no compila.
- Desde Java 16: `if (h instanceof HerramientaElectrica e) { e.revisar(); }`.
- [[evitar-instanceof|Evitar instanceof]]: una cadena de preguntas por la clase se cambia por un método que cada subclase sobrescribe.

## Al compilar

- [[sobrecarga-al-compilar|La sobrecarga se decide al compilar]], con el tipo estático de los argumentos. Sobrescribir, al ejecutar, con el objeto.
- Atributos y métodos `static` no son polimórficos.

## Sustitución

- [[principio-de-sustitucion|Principio de sustitución]]: la subclase tiene que servir donde se espera la superclase. Al sobrescribir, no exige más ni da menos.

## Errores típicos

- Llamar a un método de la subclase desde una variable de la superclase.
- Convertir sin comprobar antes con `instanceof`.
- Esperar que la sobrecarga se elija por la clase del objeto.
- Llenar el programa de `instanceof` en lugar de sobrescribir un método.
