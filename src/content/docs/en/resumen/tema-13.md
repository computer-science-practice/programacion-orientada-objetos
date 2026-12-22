---
title: 'Topic 13. Unit testing'
description: Summary of topic 13 of Object-Oriented Design and Programming, for revision.
sidebar:
  label: '13. Unit testing'
  order: 13
---

## Tests

- [[prueba-unitaria|Unit test]]: a method that uses a class and checks the result by itself. They are repeated after each change and warn of what breaks.
- [[junit|JUnit]]: class `WalletTest`, `@Test` methods without parameters, no `main`. One object of the test class for each test.
- [[asercion|Assertions]]: `assertEquals(expected, actual)`, `assertTrue`, `assertFalse`, `assertNull`, `assertNotNull`, `assertSame`, `fail`. With decimals, a margin.

## Writing them

- [[preparar-actuar-comprobar|Arrange, act, assert]]: one thing per test, with a name that says it. What is common, in `@BeforeEach`. Independent tests.
- [[probar-excepciones|Testing exceptions]]: `try` with `fail` and `catch`, or `assertThrows(X.class, () -> …)`.
- [[elegir-casos-de-prueba|Which cases]]: normal ones, boundary values, special ones (zero, empty, `null`) and those that must fail. Only through the public interface.
- All passing does not prove there are no bugs.

## Design

- [[desarrollo-guiado-por-pruebas|Test-driven development]]: a failing test, code that makes it pass, tidy up, repeat.
- [[codigo-facil-de-probar|Code that is easy to test]]: return instead of print, logic separate from input and output, one thing per method.

## Common mistakes

- Swapping the order of `expected` and `actual`.
- Comparing decimals without a margin.
- Tests that depend on each other.
- Testing how data is stored instead of what the class does.
