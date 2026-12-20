---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q21"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 21
question_label: "3.7 Exercise 21"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Kepler's equation $x = m + E\sin x$ is important in astronomy. Use the Fixed-Point Algorithm to solve this equation for $x$ when $m = 0.8$ and $E = 0.2$.

## Hint

Write the equation as $x = g(x)$ with $g(x) = 0.8 + 0.2\sin x$ and iterate from $x_1 = 0.8$.

## Solution

Write the equation as $x = g(x)$ where $g(x) = 0.8 + 0.2\sin x$. Since $|g'(x)| = |0.2\cos x| \le 0.2 < 1$, the Fixed-Point Algorithm converges. Starting with $x_1 = 0.8$:
$$x_2 = 0.943471,\quad x_3 = 0.961920,\quad x_4 = 0.964058,\quad x_5 = 0.964302,\quad x_6 = 0.964330.$$
Continuing, the sequence settles at
$$\boxed{x \approx 0.96433}.$$
Check: $0.8 + 0.2\sin(0.96433) \approx 0.8 + 0.2(0.82167) \approx 0.96433$.
