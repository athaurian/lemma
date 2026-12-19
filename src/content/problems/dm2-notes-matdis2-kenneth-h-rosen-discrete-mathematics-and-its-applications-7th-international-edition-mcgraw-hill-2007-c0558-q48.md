---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q48"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 48
question_label: "Exercise 48"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q48.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the sequence with each of these functions as its exponential generating function.

a) $f(x) = e^{3x}$

b) $f(x) = 2e^{-3x+1}$

c) $f(x) = e^{4x} + e^{-4x}$

d) $f(x) = (1 + 2x) + e^{3x}$

e) $f(x) = e^x - (1/(1 + x))$

f) $f(x) = xe^x$

g) $f(x) = e^{x^3}$

## Hint

Use $e^{cx} = \sum c^n x^n/n!$, $\dfrac{1}{1+x} = \sum (-1)^n x^n$, and for (f),(g) match powers of $x$ to the factorial denominators.

## Solution

a) $a_n = 3^n$.

b) $2e^{-3x+1} = 2e\sum (-3)^n x^n/n!$, so $a_n = 2e(-3)^n$.

c) $e^{4x} + e^{-4x} = \sum (4^n + (-4)^n)x^n/n!$, so $a_n = 4^n + (-4)^n$. This is $2\cdot 4^n$ for even $n$ and $0$ for odd $n$.

d) $(1 + 2x) + e^{3x}$ gives $a_0 = 1 + 1 = 2$, $a_1 = 2 + 3 = 5$, and $a_n = 3^n$ for $n \ge 2$.

e) $e^x - \dfrac{1}{1+x} = \sum x^n/n! - \sum n!(-1)^n x^n/n!$, so $a_n = 1 - (-1)^n n!$.

f) $xe^x = \sum_{n \ge 1}\dfrac{x^n}{(n-1)!} = \sum_{n \ge 1} n\dfrac{x^n}{n!}$, so $a_0 = 0$ and $a_n = n$ for $n \ge 1$.

g) $e^{x^3} = \sum_{k \ge 0}\dfrac{x^{3k}}{k!} = \sum_{k \ge 0}\dfrac{(3k)!}{k!}\cdot\dfrac{x^{3k}}{(3k)!}$, so $a_{3k} = \dfrac{(3k)!}{k!}$ and $a_n = 0$ otherwise.
