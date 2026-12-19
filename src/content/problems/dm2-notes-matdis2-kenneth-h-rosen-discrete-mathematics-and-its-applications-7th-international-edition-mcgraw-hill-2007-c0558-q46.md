---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q46"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 46
question_label: "Exercise 46"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q46.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a closed form for the exponential generating function for the sequence $\{a_n\}$, where

a) $a_n = (-2)^n$.

b) $a_n = -1$.

c) $a_n = n$.

d) $a_n = n(n - 1)$.

e) $a_n = 1/((n + 1)(n + 2))$.

## Hint

For (d) differentiate $e^x$ twice. For (e) note that $\frac{1}{(n+1)(n+2)n!} = \frac{1}{(n+2)!}$.

## Solution

a) $\sum_{n \ge 0} (-2)^n\dfrac{x^n}{n!} = e^{-2x}$.

b) $\sum_{n \ge 0} (-1)\dfrac{x^n}{n!} = -e^x$.

c) $\sum_{n \ge 0} n\dfrac{x^n}{n!} = x\sum_{n \ge 1}\dfrac{x^{n-1}}{(n-1)!} = xe^x$.

d) Since $\sum n(n-1)\dfrac{x^n}{n!} = x^2\sum_{n \ge 2}\dfrac{x^{n-2}}{(n-2)!} = x^2e^x$.

e) $\dfrac{1}{(n+1)(n+2)} = \dfrac{n!}{(n+2)!}$, so $\sum_{n \ge 0}\dfrac{x^n}{(n+1)(n+2)n!} = \sum_{n \ge 0}\dfrac{x^n}{(n+2)!} = \dfrac{1}{x^2}\sum_{n \ge 0}\dfrac{x^{n+2}}{(n+2)!} = \dfrac{e^x - 1 - x}{x^2}$.
