---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q29"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 29
question_label: "3.7 Exercise 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the equation $x = 2(x - x^2) = g(x)$.

(a) Sketch the graph of $y = x$ and $y = g(x)$ using the same coordinate system, and thereby approximately locate the positive root of $x = g(x)$.

(b) Try solving the equation by the Fixed-Point Algorithm starting with $x_1 = 0.7$.

(c) Solve the equation algebraically.

## Hint

The intersections of $y = x$ and $y = g(x)$ are the fixed points; then iterate and compare with the exact solution.

## Solution

**(a)** The parabola $y = 2x - 2x^2$ opens downward and meets the line $y = x$ where $2x - 2x^2 = x$. The graphs intersect at $(0,0)$ and $(\tfrac12, \tfrac12)$, so the positive root is near $x = 0.5$.

**(b)** With $x_{n+1} = 2(x_n - x_n^2)$ and $x_1 = 0.7$:
$$x_2 = 0.42,\quad x_3 = 0.4872,\quad x_4 = 0.49967,\quad x_5 \approx 0.5.$$
The Fixed-Point Algorithm converges to $0.5$ (here $|g'(0.5)| = |2 - 4(0.5)| = 0$).

**(c)** $x = 2x - 2x^2 \Rightarrow 2x^2 - x = 0 \Rightarrow x(2x - 1) = 0$, so $\boxed{x = 0 \text{ or } x = \tfrac12}$, matching the numerical result.
