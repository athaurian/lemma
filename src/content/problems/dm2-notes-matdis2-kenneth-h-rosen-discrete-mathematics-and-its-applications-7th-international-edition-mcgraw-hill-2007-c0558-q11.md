---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q11"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 11
question_label: "Exercise 11"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q11.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 570 / book p. 549)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the coefficient of $x^{10}$ in the power series of each of these functions.

a) $1/(1 - 2x)$

b) $1/(1 + x)^2$

c) $1/(1 - x)^3$

d) $1/(1 + 2x)^4$

e) $x^4/(1 - 3x)^3$

## Hint

Use the generalized binomial series $1/(1 - ax)^k = \sum_n \binom{n+k-1}{k-1} a^n x^n$ (with $a$ possibly negative) from the table of useful generating functions.

## Solution

a) $1/(1 - 2x) = \sum 2^n x^n$, so the coefficient is $2^{10} = 1024$.

b) $1/(1 + x)^2 = \sum_n (-1)^n (n + 1)x^n$, so the coefficient is $(-1)^{10}\cdot 11 = 11$.

c) $1/(1 - x)^3 = \sum_n \binom{n+2}{2}x^n$, so the coefficient is $\binom{12}{2} = 66$.

d) $1/(1 + 2x)^4 = \sum_n \binom{n+3}{3}(-2)^n x^n$, so the coefficient is $\binom{13}{3}\cdot 2^{10} = 286 \cdot 1024 = 292{,}864$.

e) The coefficient of $x^{10}$ in $x^4/(1-3x)^3$ equals the coefficient of $x^6$ in $1/(1-3x)^3$, namely $\binom{8}{2}\cdot 3^6 = 28 \cdot 729 = 20{,}412$.
