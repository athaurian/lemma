---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q28"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 28
question_label: "3.7 Exercise 28"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 25-28, use the Fixed-Point Algorithm with $x_1$ as indicated to solve the equations to five decimal places.

$$x = \sqrt{3.2 + x}; \quad x_1 = 47$$

## Hint

Iterate $x_{n+1} = \sqrt{3.2 + x_n}$ until the digits stabilize, even though the start is far from the root.

## Solution

With $g(x) = \sqrt{3.2 + x}$, the iteration is $x_{n+1} = \sqrt{3.2 + x_n}$. Starting from $x_1 = 47$:
$$x_2 = 7.08520,\quad x_3 = 3.20705,\quad x_4 = 2.53122,\quad x_5 = 2.39400,\quad x_6 = 2.36516,\quad x_7 = 2.35906.$$
Even though $x_1$ is far from the root, the sequence converges (at the fixed point $g'(x) = \frac{1}{2\sqrt{3.2+x}} \approx 0.212 < 1$), and to five decimal places
$$\boxed{x \approx 2.35742}.$$
Check: $\sqrt{3.2 + 2.35742} \approx 2.35742$.
