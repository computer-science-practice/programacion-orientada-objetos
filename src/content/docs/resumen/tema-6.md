---
title: 'Tema 6. Asociaciones'
description: Resumen del tema 6 de Diseño y Programación Orientada a Objetos para repasar.
sidebar:
  label: '6. Asociaciones'
  order: 6
---

## El diagrama

- Lo de Diseño de Bases de Datos: [[diseno-bases-datos/relacion|asociación]], [[diseno-bases-datos/multiplicidad|multiplicidad]] (`1`, `0..1`, `*`) y [[diseno-bases-datos/papel-en-una-relacion|rol]].
- Aquí el diagrama se pasa a clases de Java, no a tablas.

## En Java

- [[asociacion|Asociación]]: un atributo con una referencia al otro objeto, con el nombre del rol. Sin identificadores ni claves.
- [[navegabilidad|Navegabilidad]]: flecha abierta hacia la clase a la que se llega. Cada sentido navegable es un atributo; solo se ponen los que hacen falta.
- [[multiplicidad-en-java|Multiplicidad]]: `1`, referencia que nunca es `null`, pedida en el constructor; `0..1`, puede ser `null` y se comprueba antes de usarla; `*`, un vector con contador (una lista desde el tema 8).
- Una asociación reflexiva es un atributo del tipo de la propia clase.

## En los dos sentidos

- [[asociacion-bidireccional|Asociación en los dos sentidos]]: cada clase guarda la otra y tienen que estar de acuerdo. Un solo método actualiza los dos lados, como el constructor de `Mascota` con `dueno.anadirMascota(this)`.

## Colaborar

- [[delegacion|Delegar]]: cada tarea, en la clase que tiene los datos; si le falta algo, lo pide. `luna.telefonoDeContacto()` mejor que `luna.getDueno().getTelefono()`.
- [[dependencia|Dependencia]]: una clase usa otra como parámetro, variable local o tipo de retorno, sin guardarla. Línea discontinua con flecha.

## Errores típicos

- Usar una referencia `0..1` sin comprobar si es `null`.
- Actualizar solo un lado de una asociación en los dos sentidos.
- Poner la flecha de navegabilidad al revés.
- Dibujar una asociación cuando la clase solo recibe el otro objeto como parámetro.
- Cadenas largas de `get` que obligan a conocer cómo están hechas otras clases.
