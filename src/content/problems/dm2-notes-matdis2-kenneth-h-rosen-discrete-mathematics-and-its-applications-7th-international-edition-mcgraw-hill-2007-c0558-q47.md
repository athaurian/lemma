---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q47"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 47
question_label: "Exercise 47"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q47.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the sequence with each of these functions as its exponential generating function.

a) $f(x) = e^{-x}$

b) $f(x) = 3x^{2x}$

c) $f(x) = e^{3x} - 3e^{2x}$

d) $f(x) = (1 - x) + e^{-2x}$

e) $f(x) = e^{-2x} - (1/(1 - x))$

f) $f(x) = e^{-3x} - (1 + x) + (1/(1 - 2x))$

g) $f(x) = e^{x^2}$

## Hint

Expand each function using $e^{cx} = \sum c^n x^n/n!$ and $1/(1 - x) = \sum x^n$, collect the coefficient of $x^n$, and multiply by $n!$.

## Solution

a) $e^{-x} = \sum (-1)^n x^n/n!$, so $a_n = (-1)^n$.

b) As printed, $f(x) = 3x^{2x} = 3e^{2x\ln x}$ is not analytic at $x = 0$, so no sequence has it as exponential generating function. This appears to be a misprint. If the intended function is $f(x) = 3xe^{2x} = 3x\sum 2^n x^n/n!$, then $a_0 = 0$ and $a_n = 3n\,2^{n-1}$ for $n \ge 1$.

c) $e^{3x} - 3e^{2x} = \sum (3^n - 3\cdot 2^n)x^n/n!$, so $a_n = 3^n - 3\cdot 2^n$.

d) $(1 - x) + e^{-2x} = 1 - x + \sum (-2)^n x^n/n!$. Hence $a_0 = 1 + 1 = 2$, $a_1 = -1 - 2 = -3$, and $a_n = (-2)^n$ for $n \ge 2$.

e) $e^{-2x} - \dfrac{1}{1-x} = \sum (-2)^n x^n/n! - \sum n!\,x^n/n!$, so $a_n = (-2)^n - n!$.

f) $e^{-3x} - (1 + x) + \dfrac{1}{1-2x} = \sum [(-3)^n + n!\,2^n]x^n/n! - 1 - x$. Hence $a_0 = 1 + 1 - 1 = 1$, $a_1 = -3 + 2 - 1 = -2$, and $a_n = (-3)^n + n!\,2^n$ for $n \ge 2$.

g) $e^{x^2} = \sum_{k \ge 0}\dfrac{x^{2k}}{k!} = \sum_{k \ge 0}\dfrac{(2k)!}{k!}\cdot\dfrac{x^{2k}}{(2k)!}$, so $a_{2k} = \dfrac{(2k)!}{k!}$ and $a_{2k+1} = 0$.
