---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q37"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 37
question_label: "Exercise 37"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q37.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to solve the recurrence relation $a_k = 4a_{k-1} - 4a_{k-2} + k^2$ with initial conditions $a_0 = 2$ and $a_1 = 5$.

## Hint

Sum over $k \ge 2$ and use $\sum_{k \ge 0} k^2 x^k = \dfrac{x(1+x)}{(1-x)^3}$, so $\sum_{k \ge 2} k^2 x^k = \dfrac{x(1+x)}{(1-x)^3} - x$.

## Solution

Let $G(x) = \sum_{k \ge 0} a_k x^k$. Summing $a_k - 4a_{k-1} + 4a_{k-2} = k^2$ over $k \ge 2$:
$$(G - 2 - 5x) - 4x(G - 2) + 4x^2G = \frac{x(1 + x)}{(1 - x)^3} - x.$$
The left side is $G(1 - 2x)^2 - 2 + 3x$, so
$$G(x) = \frac{2 - 4x + \frac{x(1+x)}{(1-x)^3}}{(1 - 2x)^2}.$$
Partial fractions give
$$G(x) = \frac{-24}{1 - 2x} + \frac{6}{(1 - 2x)^2} + \frac{13}{1 - x} + \frac{5}{(1 - x)^2} + \frac{2}{(1 - x)^3}.$$
Using $\dfrac{1}{(1-x)^3} = \sum \binom{k+2}{2}x^k$ and the other series from the table,
$$a_k = (6k - 18)2^k + k^2 + 8k + 20.$$
