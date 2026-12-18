---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q78"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 78
question_label: "2.5 #30"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
---

## Problem

Show that the set of real numbers that are solutions of quadratic equations $ax^2 + bx + c = 0$, where $a$, $b$, and $c$ are integers, is countable.

## Hint

There are countably many triples $(a, b, c)$, and each quadratic has at most two real roots. A countable union of finite sets is countable.

## Solution

Let $T = \{(a,b,c) \in \mathbb{Z}^3 : a \ne 0\}$. Since $\mathbb{Z}$ is countable, $\mathbb{Z}^3 = \mathbb{Z} \times \mathbb{Z} \times \mathbb{Z}$ is countable as a product of countably many countable sets (or by Exercise 19 applied twice), and $T$ is a subset, hence countable.

For each triple $(a,b,c) \in T$, let $R(a,b,c)$ be the set of real roots of $ax^2 + bx + c = 0$. A nonzero quadratic has at most two real roots, so each $R(a,b,c)$ is finite.

The set of all such real roots is

$$
\bigcup_{(a,b,c) \in T} R(a,b,c),
$$

a countable union of finite sets, hence countable (Exercise 27).
