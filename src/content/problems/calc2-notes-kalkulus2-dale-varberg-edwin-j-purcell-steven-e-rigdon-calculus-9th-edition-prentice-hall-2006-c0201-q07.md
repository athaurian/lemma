---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q07"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 7
question_label: "3.7 Exercise 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 204)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-14, use Newton's Method to approximate the indicated root of the given equation accurate to five decimal places. Begin by sketching a graph.

The largest root of $x - 2 + 2\cos x = 0$ (see Problem 4)

## Hint

Use $f(x) = x - 2 + 2\cos x$ in $x_{n+1} = x_n - f(x_n)/f'(x_n)$.

## Solution

Let $f(x) = x - 2 + 2\cos x$ and $f'(x) = 1 - 2\sin x$. Newton's formula is
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
A sketch shows a single crossing of the $x$-axis near $1.1$. Starting with $x_1 = 1.5$:
$$x_2 = 1.139669,\quad x_3 = 1.109631,\quad x_4 = 1.109144,\quad x_5 = 1.109144$$
The sequence stabilizes at $x \approx \boxed{1.10914}$, accurate to five decimal places, and substituting gives $f(1.10914) \approx 0$.
