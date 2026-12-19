---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q45"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 45
question_label: "Exercise 45"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q45.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a closed form for the exponential generating function for the sequence $\{a_n\}$, where

a) $a_n = 2$.

b) $a_n = (-1)^n$.

c) $a_n = 3^n$.

d) $a_n = n + 1$.

e) $a_n = 1/(n + 1)$.

## Hint

The exponential generating function is $\sum_{n \ge 0} a_n x^n/n!$. Use $e^x = \sum x^n/n!$ and adjust by differentiation or integration.

## Solution

a) $\sum_{n \ge 0} 2\dfrac{x^n}{n!} = 2e^x$.

b) $\sum_{n \ge 0} (-1)^n\dfrac{x^n}{n!} = e^{-x}$.

c) $\sum_{n \ge 0} 3^n\dfrac{x^n}{n!} = e^{3x}$.

d) $\sum_{n \ge 0} (n+1)\dfrac{x^n}{n!} = \sum_{n \ge 1} n\dfrac{x^n}{n!} + \sum_{n \ge 0}\dfrac{x^n}{n!} = x\sum_{n \ge 1}\dfrac{x^{n-1}}{(n-1)!} + e^x = xe^x + e^x = (1 + x)e^x$.

e) $\sum_{n \ge 0}\dfrac{x^n}{(n+1)n!} = \dfrac{1}{x}\sum_{n \ge 0}\dfrac{x^{n+1}}{(n+1)!} = \dfrac{e^x - 1}{x}$.
