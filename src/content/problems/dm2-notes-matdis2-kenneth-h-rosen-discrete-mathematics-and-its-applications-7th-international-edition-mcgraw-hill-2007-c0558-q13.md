---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q13"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 13
question_label: "Exercise 13"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q13.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 570 / book p. 549)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to determine the number of different ways 10 identical balloons can be given to four children if each child receives at least two balloons.

## Hint

Each child contributes a factor $x^2 + x^3 + x^4 + \cdots$ and we want the coefficient of $x^{10}$ in the fourth power.

## Solution

The generating function is
$$(x^2 + x^3 + x^4 + \cdots)^4 = x^8(1 + x + x^2 + \cdots)^4 = \frac{x^8}{(1 - x)^4}.$$
We need the coefficient of $x^{10}$, which is the coefficient of $x^2$ in $1/(1-x)^4 = \sum_k \binom{k+3}{3}x^k$:
$$\binom{2 + 3}{3} = \binom{5}{3} = 10.$$
Equivalently, give every child 2 balloons and distribute the remaining 2 among 4 children: $\binom{2+3}{3} = 10$ ways.
