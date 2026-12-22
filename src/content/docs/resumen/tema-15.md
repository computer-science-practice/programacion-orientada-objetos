---
title: 'Tema 15. Diseñar una aplicación'
description: Resumen del tema 15 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '15. Diseñar una aplicación'
  order: 15
---

## Del problema al diseño

- [[de-requisitos-a-clases|Del enunciado a las clases]]: sustantivos, candidatos a clases o atributos; verbos, a métodos. Decidir cada uno.
- [[asignar-responsabilidades|Responsabilidades]]: a la clase que tiene la información. Lo que necesita a varias, lo coordina una que las conoce.
- [[cohesion-y-acoplamiento|Cohesión y acoplamiento]]: mucha cohesión (una responsabilidad por clase), poco acoplamiento (solo la interfaz pública).

## Organizar la aplicación

- [[modelo-vista-controlador|Modelo, vista y controlador]]: el modelo no lee ni escribe; la vista enseña; el controlador recibe las órdenes, llama al modelo y pasa el resultado a la vista.
- [[depender-de-interfaces|Depender de interfaces]]: recibir los objetos desde fuera y como interfaz. Permite cambiar la vista o usar una falsa en las pruebas.

## Principios

- [[principios-solid|SOLID]]: responsabilidad única, abierto y cerrado, sustitución, interfaces pequeñas, depender de abstracciones.
- [[refactorizar|Refactorizar]]: cambiar la estructura sin cambiar lo que hace, en pasos pequeños y con pruebas.

## Errores típicos

- Escribir en pantalla desde el modelo.
- Clases que lo hacen todo.
- Cambiar los datos de otra clase en lugar de pedírselo.
- Refactorizar sin pruebas.
