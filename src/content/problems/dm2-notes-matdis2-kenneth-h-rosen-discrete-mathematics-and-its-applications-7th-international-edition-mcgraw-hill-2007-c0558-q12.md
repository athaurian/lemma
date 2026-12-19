---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q12"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 12
question_label: "Exercise 12"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q12.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 570 / book p. 549)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the coefficient of $x^{12}$ in the power series of each of these functions.

a) $1/(1 + 3x)$

b) $1/(1 - 2x)^2$

c) $1/(1 + x)^8$

d) $1/(1 - 4x)^3$

e) $x^3/(1 + 4x)^2$

## Hint

Use $1/(1 - ax)^k = \sum_n \binom{n+k-1}{k-1} a^n x^n$ and shift the index for the $x^3$ factor in (e).

## Solution

a) $1/(1 + 3x) = \sum (-3)^n x^n$, so the coefficient is $(-3)^{12} = 531{,}441$.

b) $1/(1 - 2x)^2 = \sum (n + 1)2^n x^n$, so the coefficient is $13 \cdot 2^{12} = 13 \cdot 4096 = 53{,}248$.

c) $1/(1 + x)^8 = \sum \binom{n+7}{7}(-1)^n x^n$, so the coefficient is $\binom{19}{7} = 50{,}388$.

d) $1/(1 - 4x)^3 = \sum \binom{n+2}{2}4^n x^n$, so the coefficient is $\binom{14}{2}\cdot 4^{12} = 91 \cdot 16{,}777{,}216 = 1{,}526{,}726{,}656$.

e) The coefficient of $x^{12}$ in $x^3/(1+4x)^2$ equals the coefficient of $x^9$ in $1/(1+4x)^2$, namely $\binom{10}{1}(-4)^9 = 10\cdot(-262{,}144) = -2{,}621{,}440$.
