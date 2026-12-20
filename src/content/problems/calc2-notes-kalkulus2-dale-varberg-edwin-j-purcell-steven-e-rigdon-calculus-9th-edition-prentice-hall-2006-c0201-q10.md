---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q10"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 10
question_label: "3.7 Exercise 10"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-14, use Newton's Method to approximate the indicated root of the given equation accurate to five decimal places. Begin by sketching a graph.

The root of $2x - \sin x = 1$

## Hint

Rewrite as $f(x) = 2x - \sin x - 1 = 0$ before applying Newton's Method.

## Solution

Let $f(x) = 2x - \sin x - 1$ and $f'(x) = 2 - \cos x$. Newton's formula is
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
The sketch shows a single root between 0 and 1. Starting with $x_1 = 0.5$:
$$x_2 = 0.927137,\quad x_3 = 0.888299,\quad x_4 = 0.887862,\quad x_5 = 0.887862$$
The sequence stabilizes at $x \approx \boxed{0.88786}$, accurate to five decimal places, and substituting gives $f(0.88786) \approx 0$.
