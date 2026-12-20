---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q12"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 12
question_label: "3.7 Exercise 12"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-14, use Newton's Method to approximate the indicated root of the given equation accurate to five decimal places. Begin by sketching a graph.

All real roots of $x^4 + 6x^3 + 2x^2 + 24x - 8 = 0$

## Hint

Apply Newton's Method from several starting values; the polynomial factors, which reveals where the roots are.

## Solution

Let $f(x) = x^4 + 6x^3 + 2x^2 + 24x - 8$ and $f'(x) = 4x^3 + 18x^2 + 4x + 24$. Newton's formula is
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
A sketch shows real $x$-intercepts near $-6.3$ and $0.3$. Starting from $x_1 = 0.3$:
$$x_2 = 0.316708,\quad x_3 = 0.316625,\quad x_4 = 0.316625.$$
Starting from $x_1 = -6.5$:
$$x_2 = -6.329963,\quad x_3 = -6.316702,\quad x_4 = -6.316625.$$

The exact check comes from factoring:
$$x^4 + 6x^3 + 2x^2 + 24x - 8 = (x^2 + 4)(x^2 + 6x - 2),$$
so the real roots are $\boxed{x = -3 - \sqrt{11} \approx -6.31662,\ x = -3 + \sqrt{11} \approx 0.31662}$; the remaining roots are $\pm 2i$, which are not real.
