---
title: 'Topic 15. Designing an application'
description: Summary of topic 15 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '15. Designing an application'
  order: 15
---

## From the problem to the design

- [[de-requisitos-a-clases|From the description to the classes]]: nouns, candidates for classes or attributes; verbs, for methods. Decide each one.
- [[asignar-responsabilidades|Responsibilities]]: to the class that has the information. What needs several is coordinated by one that knows them.
- [[cohesion-y-acoplamiento|Cohesion and coupling]]: high cohesion (one responsibility per class), low coupling (only the public interface).

## Organising the application

- [[modelo-vista-controlador|Model, view and controller]]: the model neither reads nor prints; the view shows; the controller receives the commands, calls the model and passes the result to the view.
- [[depender-de-interfaces|Depending on interfaces]]: receive objects from outside and as an interface. It allows changing the view or using a fake one in tests.

## Principles

- [[principios-solid|SOLID]]: single responsibility, open and closed, substitution, small interfaces, depending on abstractions.
- [[refactorizar|Refactoring]]: changing the structure without changing what it does, in small steps and with tests.

## Common mistakes

- Printing on screen from the model.
- Classes that do everything.
- Changing another class's data instead of asking it.
- Refactoring without tests.
