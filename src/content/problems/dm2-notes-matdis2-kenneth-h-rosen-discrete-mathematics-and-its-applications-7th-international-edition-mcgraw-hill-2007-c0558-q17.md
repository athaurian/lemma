---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q17"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 17
question_label: "Exercise 17"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q17.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In how many ways can 25 identical donuts be distributed to four police officers so that each officer gets at least three but no more than seven donuts?

## Hint

Each officer contributes $x^3 + x^4 + \cdots + x^7 = x^3(1 - x^5)/(1 - x)$, and we want the coefficient of $x^{25}$.

## Solution

The generating function is
$$(x^3 + x^4 + \cdots + x^7)^4 = x^{12}\frac{(1 - x^5)^4}{(1 - x)^4}.$$
We need the coefficient of $x^{13}$ in $(1 - x^5)^4/(1 - x)^4$. With $(1 - x^5)^4 = 1 - 4x^5 + 6x^{10} - \cdots$ and $\dfrac{1}{(1-x)^4} = \sum_k \binom{k+3}{3}x^k$:
$$[x^{13}] = \binom{16}{3} - 4\binom{11}{3} + 6\binom{6}{3} = 560 - 660 + 120 = 20.$$
