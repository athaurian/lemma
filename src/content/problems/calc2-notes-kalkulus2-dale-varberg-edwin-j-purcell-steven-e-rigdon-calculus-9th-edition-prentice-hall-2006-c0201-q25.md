---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q25"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 25
question_label: "3.7 Exercise 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 25-28, use the Fixed-Point Algorithm with $x_1$ as indicated to solve the equations to five decimal places.

$$x = \frac{3}{2}\cos x; \quad x_1 = 1$$

## Hint

Iterate $x_{n+1} = \frac{3}{2}\cos x_n$ and watch whether the values settle down.

## Solution

With $g(x) = \frac{3}{2}\cos x$ and $g'(x) = -\frac{3}{2}\sin x$, the Fixed-Point Algorithm gives $x_{n+1} = g(x_n)$. Starting from $x_1 = 1$:
$$x_2 = 0.81045,\quad x_3 = 1.03375,\quad x_4 = 0.76739,\quad x_5 = 1.07958,\quad x_6 = 0.70754,\quad x_7 = 1.13994.$$
The iterates oscillate with growing amplitude instead of settling down, so the Fixed-Point Algorithm diverges here and does not produce a five-decimal answer.

The fixed point would satisfy $x = \frac{3}{2}\cos x$, which has $x \approx 0.91486$, but there $|g'(x)| = \frac{3}{2}\sin x \approx 1.189 > 1$, so the fixed point is repelling. Solving $x = \frac{3}{2}\cos x$ by another method (for example Newton's Method) gives $\boxed{x \approx 0.91486}$.
