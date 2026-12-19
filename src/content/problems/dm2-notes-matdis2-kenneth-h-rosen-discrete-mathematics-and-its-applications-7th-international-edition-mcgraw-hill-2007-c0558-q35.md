---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q35"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 35
question_label: "Exercise 35"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q35.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to solve the recurrence relation $a_k = 5a_{k-1} - 6a_{k-2}$ with initial conditions $a_0 = 6$ and $a_1 = 30$.

## Hint

For a second-order recurrence, $G(x) = \dfrac{a_0 + (a_1 - 5a_0)x}{1 - 5x + 6x^2}$.

## Solution

Let $G(x) = \sum_{k \ge 0} a_k x^k$. Summing $a_k - 5a_{k-1} + 6a_{k-2} = 0$ over $k \ge 2$:
$$(G - a_0 - a_1x) - 5x(G - a_0) + 6x^2G = 0,$$
so
$$G(x)(1 - 5x + 6x^2) = a_0 + (a_1 - 5a_0)x = 6 + 0\cdot x = 6.$$
Since $1 - 5x + 6x^2 = (1 - 2x)(1 - 3x)$,
$$G(x) = \frac{6}{(1 - 2x)(1 - 3x)} = \frac{-12}{1 - 2x} + \frac{18}{1 - 3x},$$
hence $a_k = 18\cdot 3^k - 12\cdot 2^k$.
