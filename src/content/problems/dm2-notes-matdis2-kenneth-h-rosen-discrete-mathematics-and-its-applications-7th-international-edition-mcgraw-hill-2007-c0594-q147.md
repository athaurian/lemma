---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q147"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 147
question_label: "Exercise 20"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the relation that contains the pair $(a, b)$ if $a$ and $b$ are cities such that there is a direct non-stop airline flight from $a$ to $b$. When is $(a, b)$ in a) $R^2$? b) $R^3$? c) $R^{*}$?

## Hint

A pair belongs to $R^k$ exactly when the two cities are connected by a route of $k$ flights.

## Solution

- $(a, b) \in R^2$ if and only if there is a city $c$ with a non-stop flight from $a$ to $c$ and a non-stop flight from $c$ to $b$. In words, $a$ and $b$ are connected by a route with exactly two flights, that is, one stopover at $c$.
- $(a, b) \in R^3$ if and only if there are cities $c$ and $d$ with non-stop flights $a \to c$, $c \to d$, and $d \to b$. That is a route with exactly three flights, or two stopovers.
- $(a, b) \in R^{*}$ if and only if $(a, b)$ belongs to $R^k$ for at least one $k \ge 1$, that is, exactly when there is a route from $a$ to $b$ using one or more non-stop flights. Since the set of cities is finite, any such route can be shortened to one that visits no city twice, so a bounded number of flights always suffices. In particular, $(a, a) \in R^{*}$ exactly when there is a nonempty cycle of flights starting and ending at $a$.
