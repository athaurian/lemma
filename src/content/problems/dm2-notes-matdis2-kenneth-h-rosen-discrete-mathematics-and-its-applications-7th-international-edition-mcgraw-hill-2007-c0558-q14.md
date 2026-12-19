---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q14"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 14
question_label: "Exercise 14"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q14.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 570 / book p. 549)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to determine the number of different ways 12 identical action figures can be given to five children so that each child receives at most three action figures.

## Hint

Each child contributes $1 + x + x^2 + x^3 = (1 - x^4)/(1 - x)$, and we want the coefficient of $x^{12}$ in the fifth power.

## Solution

The generating function is
$$(1 + x + x^2 + x^3)^5 = \frac{(1 - x^4)^5}{(1 - x)^5}.$$
Using $(1 - x^4)^5 = 1 - 5x^4 + 10x^8 - 10x^{12} + \cdots$ and $\dfrac{1}{(1-x)^5} = \sum_k \binom{k+4}{4}x^k$:
$$[x^{12}] = \binom{16}{4} - 5\binom{12}{4} + 10\binom{8}{4} - 10\binom{4}{4} = 1820 - 5(495) + 10(70) - 10 = 35.$$
