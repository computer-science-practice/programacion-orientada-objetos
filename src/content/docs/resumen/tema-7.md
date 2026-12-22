---
title: 'Tema 7. Agregación, composición y clases asociativas'
description: Resumen del tema 7 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '7. Agregación y composición'
  order: 7
---

## Un todo y sus partes

- [[agregacion|Agregación]] (rombo vacío en el todo): las partes existen por su cuenta, se comparten y sobreviven al todo. En Java, como una asociación: el todo guarda referencias que le llegan de fuera.
- [[composicion|Composición]] (rombo lleno): cada parte es de un solo todo y desaparece con él. En Java, el todo crea sus partes con los datos que recibe y no las entrega.

## Copiar

- [[copiar-un-todo|Copiar un objeto compuesto]]: copiar las referencias es una copia superficial, que vale en una agregación. Una composición necesita copia profunda: partes nuevas, una a una.
- Con partes inmutables, basta con un vector nuevo que apunte a las mismas partes. El vector nunca se comparte.

## Clases asociativas

- [[clase-asociativa|Clase asociativa]]: una asociación con datos de la pareja. En Java, una clase normal que apunta a los dos extremos; se navega a través de ella.
- Admite un objeto por pareja. Si una pareja puede repetirse, se dibuja como una clase normal con dos asociaciones.

## Elegir

- [[elegir-la-relacion|Elegir la relación]]: ¿todo y partes? ¿Partes compartidas o que viven solas? ¿Partes de un solo todo? ¿Datos de la pareja?
- Ante la duda entre asociación y agregación, asociación.

## Errores típicos

- En una composición, recibir partes ya creadas o devolverlas con un *getter* público.
- Copiar el vector de partes con `lineas = otra.lineas`.
- Poner el dato de la pareja en uno de los extremos.
