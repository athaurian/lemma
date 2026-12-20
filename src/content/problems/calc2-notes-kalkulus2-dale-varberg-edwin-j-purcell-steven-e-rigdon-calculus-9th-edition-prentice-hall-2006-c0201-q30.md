---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q30"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 30
question_label: "3.7 Exercise 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Follow the directions of Problem 29 for $x = 5(x - x^2) = g(x)$.

## Hint

The intersections of $y = x$ and $y = g(x)$ are the fixed points; then iterate from $x_1 = 0.7$ and compare with the exact solution.

## Solution

**(a)** The parabola $y = 5x - 5x^2$ meets the line $y = x$ where $5x - 5x^2 = x$. The graphs intersect at $(0,0)$ and $(\tfrac45, \tfrac45)$, so the positive root is near $x = 0.8$.

**(b)** With $x_{n+1} = 5(x_n - x_n^2)$ and $x_1 = 0.7$:
$$x_2 = 1.05,\quad x_3 = -0.2625,\quad x_4 \approx -1.65703,\quad x_5 \approx -22.01392.$$
The values run away, so the Fixed-Point Algorithm diverges here: at the fixed point $x = 0.8$ we have $|g'(0.8)| = |5 - 10(0.8)| = 3 > 1$.

**(c)** $x = 5x - 5x^2 \Rightarrow 5x^2 - 4x = 0 \Rightarrow x(5x - 4) = 0$, so $\boxed{x = 0 \text{ or } x = \tfrac45}$.
