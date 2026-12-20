---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q22"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 22
question_label: "3.7 Exercise 22"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch the graph of $y = x^{1/3}$. Obviously, its only $x$-intercept is zero. Convince yourself that Newton's Method fails to converge. Explain this failure.

## Hint

Compute the Newton iteration for $f(x) = x^{1/3}$ and see what happens to the sequence.

## Solution

The graph of $y = x^{1/3}$ passes through the origin with a vertical tangent, since $y \to 0$ but $y' = \tfrac{1}{3}x^{-2/3} \to \infty$ as $x \to 0$.

For $f(x) = x^{1/3}$ we have $f'(x) = \tfrac{1}{3}x^{-2/3}$, so Newton's formula gives
$$x_{n+1} = x_n - \frac{x_n^{1/3}}{\tfrac{1}{3}x_n^{-2/3}} = x_n - 3x_n = -2x_n.$$
Thus $|x_{n+1}| = 2|x_n|$: the magnitudes double and the signs alternate, so the sequence diverges for every $x_1 \neq 0$ (for example $x_1 = 1, -2, 4, -8, \ldots$).

The failure occurs because Newton's Method relies on the linear approximation at the root, which requires $f'(r) \neq 0$. At $r = 0$ the tangent is vertical and $f'$ is undefined, so each iterate is thrown to the opposite side of the root at twice the distance.
