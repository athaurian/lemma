---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q36"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 36
question_label: "Exercise 36"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q36.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to solve the recurrence relation $a_k = a_{k-1} + 2a_{k-2} + 2^k$ with initial conditions $a_0 = 4$ and $a_1 = 12$.

## Hint

Sum over $k \ge 2$, using $\sum_{k \ge 2} 2^k x^k = \dfrac{1}{1 - 2x} - 1 - 2x$.

## Solution

Let $G(x) = \sum_{k \ge 0} a_k x^k$. Summing $a_k - a_{k-1} - 2a_{k-2} = 2^k$ over $k \ge 2$:
$$(G - 4 - 12x) - x(G - 4) - 2x^2G = \frac{1}{1 - 2x} - 1 - 2x.$$
The left side is $G(1 - x - 2x^2) - 4 - 8x$, and $1 - x - 2x^2 = (1 - 2x)(1 + x)$. Hence
$$G(x) = \frac{4 + 6x + \frac{1}{1-2x}}{(1 - 2x)(1 + x)} = \frac{4 - 12x^2}{(1 - 2x)^2(1 + x)}.$$
Partial fractions give
$$G(x) = \frac{38/9}{1 - 2x} + \frac{2/3}{(1 - 2x)^2} - \frac{8/9}{1 + x}.$$
Since $\dfrac{1}{(1-2x)^2} = \sum (k+1)2^k x^k$ and $\dfrac{1}{1+x} = \sum (-1)^k x^k$,
$$a_k = \frac{38}{9}2^k + \frac{2}{3}(k+1)2^k - \frac{8}{9}(-1)^k = \frac{44\cdot 2^k + 6k\cdot 2^k - 8(-1)^k}{9}.$$
