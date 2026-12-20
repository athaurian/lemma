---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q26"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 26
question_label: "3.7 Exercise 26"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 25-28, use the Fixed-Point Algorithm with $x_1$ as indicated to solve the equations to five decimal places.

$$x = 2 - \sin x; \quad x_1 = 2$$

## Hint

Iterate $x_{n+1} = 2 - \sin x_n$ until the digits stabilize.

## Solution

With $g(x) = 2 - \sin x$ and $g'(x) = -\cos x$, the iteration is $x_{n+1} = 2 - \sin x_n$. Starting from $x_1 = 2$:
$$x_2 = 1.09070,\quad x_3 = 1.11305,\quad x_4 = 1.10295,\quad x_5 = 1.10746,\quad x_6 = 1.10543,\quad x_7 = 1.10634.$$
The values oscillate around the limit but close in, since at the fixed point $|g'(x)| = |\cos x| \approx 0.445 < 1$. To five decimal places,
$$\boxed{x \approx 1.10914}.$$
