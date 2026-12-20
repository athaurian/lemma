---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q11"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 11
question_label: "3.7 Exercise 11"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-14, use Newton's Method to approximate the indicated root of the given equation accurate to five decimal places. Begin by sketching a graph.

All real roots of $x^4 - 8x^3 + 22x^2 - 24x + 8 = 0$

## Hint

Apply Newton's Method from several starting values; the polynomial factors, which reveals where the roots are.

## Solution

Let $f(x) = x^4 - 8x^3 + 22x^2 - 24x + 8$ and $f'(x) = 4x^3 - 24x^2 + 44x - 24$. Newton's formula is
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
A sketch shows real $x$-intercepts near $0.6$, $2$ and $3.4$. Starting from $x_1 = 0.5$:
$$x_2 = 0.575,\quad x_3 = 0.585586,\quad x_4 = 0.585786,\quad x_5 = 0.585786.$$
Starting from $x_1 = 2.1$:
$$x_2 = 2.049747,\quad x_3 = 2.024843,\quad x_4 = 2.012418,\quad x_5 = 2.006208,$$
which approaches $2$ slowly because $2$ is a double root (convergence is only linear there).

The exact check comes from factoring:
$$x^4 - 8x^3 + 22x^2 - 24x + 8 = (x-2)^2(x^2 - 4x + 2),$$
so the real roots are $\boxed{x = 2 - \sqrt{2} \approx 0.58579,\ x = 2,\ x = 2 + \sqrt{2} \approx 3.41421}$.
