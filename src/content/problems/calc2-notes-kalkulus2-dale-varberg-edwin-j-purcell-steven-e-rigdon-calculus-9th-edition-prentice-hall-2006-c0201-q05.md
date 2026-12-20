---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 5
question_label: "3.7 Exercise 5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 204)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-14, use Newton's Method to approximate the indicated root of the given equation accurate to five decimal places. Begin by sketching a graph.

The largest root of $x^3 + 6x^2 + 9x + 1 = 0$

## Hint

Use $f(x) = x^3 + 6x^2 + 9x + 1$ in $x_{n+1} = x_n - f(x_n)/f'(x_n)$, starting near the largest $x$-intercept.

## Solution

Let $f(x) = x^3 + 6x^2 + 9x + 1$ and $f'(x) = 3x^2 + 12x + 9$. Newton's formula is
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
A sketch shows three $x$-intercepts near $-3.53$, $-2.35$ and $-0.12$, so the largest root is near $-0.12$. Starting with $x_1 = -0.5$:
$$x_2 = 0.066667,\quad x_3 = -0.099124,\quad x_4 = -0.120280,\quad x_5 = -0.120615,\quad x_6 = -0.120615$$
The sequence stabilizes at $x \approx \boxed{-0.12061}$, accurate to five decimal places, and substituting gives $f(-0.12061) \approx 0$.
