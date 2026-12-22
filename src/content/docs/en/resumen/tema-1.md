---
title: 'Topic 1. Why objects'
description: Summary of topic 1 of Object-Oriented Design and Programming for revision.
sidebar:
  label: '1. Why objects'
  order: 1
---

## Two paradigms

- [[paradigma-de-programacion|Programming paradigm]]: a way of splitting a program into pieces.
- Structured or procedural programming (C's): data in structures, separate functions that receive and change it.
- Its problems in large programs: any function can touch any data, and a change forces you to review many functions.
- [[programacion-orientada-a-objetos|Object-oriented programming]]: each object keeps its data together with the operations that use it. Loops, conditionals and functions are still there, inside.

## Objects

- [[objeto|Object]]: data, behaviour and identity.
- [[estado-de-un-objeto|State]]: the values of its data at a given moment. In a good design it only changes through its own behaviour, and behaviour depends on it.
- [[identidad-de-un-objeto|Identity]]: two objects with the same state are still two objects.
- [[mensaje|Message]]: what one object asks another to do. The sender only knows which messages the other understands, not how it carries them out.

## Classes

- [[clase|Class]]: which data (attributes) and which behaviour (operations) each object of a kind has, without particular values.
- [[instancia|Instance]]: each object of a class, with its own values.
- In UML, a class is a box with a name, attributes and operations. An object is written `name: Class`, underlined, with the value of each attribute.

## Finding the classes

- [[identificar-las-clases|Method]]: nouns in the statement are candidates; drop those that are only a piece of data of another class; verbs give the operations; check with a concrete case.
- Each class, with a clear responsibility.
- [[abstraccion|Abstraction]]: keeping what matters for the problem. It depends on the problem: there is no single right one.

## What you gain

- Each piece of data has someone in charge, so a bug is in a single class.
- Changes stay inside the class.
- Classes can be reused and have the names of the problem.

## Typical mistakes

- Making a class of every noun, even if it is only a piece of data.
- Confusing the class with one of its objects.
- Changing another object's data from outside instead of sending it a message.
- Thinking that two objects with the same values are the same object.
