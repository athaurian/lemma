---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q24"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 24
question_label: "Exercise 24"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q24.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) What is the generating function for $\{a_k\}$, where $a_k$ is the number of solutions of $x_1 + x_2 + x_3 + x_4 = k$ when $x_1, x_2, x_3$, and $x_4$ are integers with $x_1 \ge 3$, $1 \le x_2 \le 5$, $0 \le x_3 \le 4$, and $x_4 \ge 1$?

b) Use your answer to part (a) to find $a_7$.

## Hint

Build one factor per variable and simplify: the four factors are $x^3/(1-x)$, $x(1-x^5)/(1-x)$, $(1-x^5)/(1-x)$, and $x/(1-x)$.

## Solution

a) Multiplying the four factors:
$$G(x) = \frac{x^3}{1 - x}\cdot\frac{x(1 - x^5)}{1 - x}\cdot\frac{1 - x^5}{1 - x}\cdot\frac{x}{1 - x} = \frac{x^5(1 - x^5)^2}{(1 - x)^4}.$$

b) The coefficient of $x^7$ equals the coefficient of $x^2$ in $(1 - x^5)^2/(1 - x)^4$. Since $(1 - x^5)^2 = 1 - 2x^5 + x^{10}$, only the $1$ contributes to $x^2$:
$$a_7 = \binom{2 + 3}{3} = \binom{5}{3} = 10.$$
