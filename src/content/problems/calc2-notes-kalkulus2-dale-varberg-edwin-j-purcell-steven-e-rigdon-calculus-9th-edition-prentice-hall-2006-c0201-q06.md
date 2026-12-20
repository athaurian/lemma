---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 6
question_label: "3.7 Exercise 6"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 204)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-14, use Newton's Method to approximate the indicated root of the given equation accurate to five decimal places. Begin by sketching a graph.

The real root of $7x^3 + x - 5 = 0$

## Hint

Use $f(x) = 7x^3 + x - 5$ in $x_{n+1} = x_n - f(x_n)/f'(x_n)$.

## Solution

Let $f(x) = 7x^3 + x - 5$ and $f'(x) = 21x^2 + 1$. Newton's formula is
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
Since $f(0) = -5$ and $f(1) = 3$, the sketch shows the only real root lies between 0 and 1. Starting with $x_1 = 0.8$:
$$x_2 = 0.842659,\quad x_3 = 0.840704,\quad x_4 = 0.840699,\quad x_5 = 0.840699$$
The sequence stabilizes at $x \approx \boxed{0.84070}$, accurate to five decimal places, and substituting gives $f(0.84070) \approx 0$.
