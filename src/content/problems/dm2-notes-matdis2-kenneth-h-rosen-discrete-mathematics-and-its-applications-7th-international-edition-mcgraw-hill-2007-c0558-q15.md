---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q15"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 15
question_label: "Exercise 15"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q15.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 570 / book p. 549)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to determine the number of different ways 15 identical stuffed animals can be given to six children so that each child receives at least one but no more than three stuffed animals.

## Hint

Each child contributes $x + x^2 + x^3 = x(1 - x^3)/(1 - x)$, and we want the coefficient of $x^{15}$ in the sixth power.

## Solution

The generating function is
$$(x + x^2 + x^3)^6 = x^6\frac{(1 - x^3)^6}{(1 - x)^6}.$$
We need the coefficient of $x^9$ in $(1 - x^3)^6/(1 - x)^6$. With $(1 - x^3)^6 = 1 - 6x^3 + 15x^6 - 20x^9 + \cdots$ and $\dfrac{1}{(1-x)^6} = \sum_k \binom{k+5}{5}x^k$:
$$[x^9] = \binom{14}{5} - 6\binom{11}{5} + 15\binom{8}{5} - 20\binom{5}{5} = 2002 - 2772 + 840 - 20 = 50.$$
