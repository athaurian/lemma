---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 8
question_label: "3.7 Exercise 8"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-14, use Newton's Method to approximate the indicated root of the given equation accurate to five decimal places. Begin by sketching a graph.

The smallest positive root of $2\cos x - \sin x = 0$ (see Problem 3)

## Hint

Use $f(x) = 2\cos x - \sin x$ in $x_{n+1} = x_n - f(x_n)/f'(x_n)$.

## Solution

Let $f(x) = 2\cos x - \sin x$ and $f'(x) = -2\sin x - \cos x$. Newton's formula is
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
A sketch shows the smallest positive crossing near $x = 1$. Starting with $x_1 = 1$:
$$x_2 = 1.107561,\quad x_3 = 1.107149,\quad x_4 = 1.107149$$
The sequence stabilizes at $x \approx \boxed{1.10715}$, accurate to five decimal places, and substituting gives $f(1.10715) \approx 0$.
