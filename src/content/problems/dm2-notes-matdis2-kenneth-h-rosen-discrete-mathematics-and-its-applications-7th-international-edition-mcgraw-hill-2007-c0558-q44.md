---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q44"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 44
question_label: "Exercise 44"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q44.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

This exercise shows how to use generating functions to derive a formula for the sum of the first $n$ squares.

a) Show that $(x^2 + x)/(1 - x)^4$ is the generating function for the sequence $\{a_n\}$, where $a_n = 1^2 + 2^2 + \cdots + n^2$.

b) Use part (a) to find an explicit formula for the sum $1^2 + 2^2 + \cdots + n^2$.

## Hint

Start from $\sum_{n \ge 0} n^2 x^n = \dfrac{x(1+x)}{(1-x)^3}$ and multiply by $1/(1-x)$ to form partial sums.

## Solution

a) We have $\dfrac{1}{1 - x} = \sum n x^n$, and differentiating $\sum x^n = \dfrac{1}{1-x}$ gives $\sum n x^{n-1} = \dfrac{1}{(1-x)^2}$, so $\sum n x^n = \dfrac{x}{(1-x)^2}$. Differentiating once more and multiplying by $x$ gives
$$\sum_{n \ge 0} n^2 x^n = \frac{x(1 + x)}{(1 - x)^3}.$$
The generating function for the partial sums $a_n = \sum_{k=1}^{n} k^2$ is obtained by dividing by $1 - x$:
$$\sum_{n \ge 0} a_n x^n = \frac{1}{1 - x}\cdot\frac{x(1 + x)}{(1 - x)^3} = \frac{x^2 + x}{(1 - x)^4}.$$

b) Since $\dfrac{1}{(1-x)^4} = \sum_{n \ge 0}\binom{n+3}{3}x^n$,
$$a_n = \binom{n + 2}{3} + \binom{n + 1}{3} = \frac{(n+2)(n+1)n + (n+1)n(n-1)}{6} = \frac{n(n+1)(2n+1)}{6}.$$
