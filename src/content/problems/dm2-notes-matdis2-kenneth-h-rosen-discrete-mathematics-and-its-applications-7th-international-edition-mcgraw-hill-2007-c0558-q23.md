---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q23"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 23
question_label: "Exercise 23"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q23.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) What is the generating function for $\{a_k\}$, where $a_k$ is the number of solutions of $x_1 + x_2 + x_3 = k$ when $x_1, x_2$, and $x_3$ are integers with $x_1 \ge 2$, $0 \le x_2 \le 3$, and $2 \le x_3 \le 5$?

b) Use your answer to part (a) to find $a_6$.

## Hint

For (a) multiply one factor per variable: $x^2/(1-x)$ for $x_1 \ge 2$, $1 + x + x^2 + x^3$ for $x_2$, and $x^2(1 + x + x^2 + x^3 + x^4)$ for $x_3$. For (b) extract the coefficient of $x^6$.

## Solution

a) Each value of a variable contributes the corresponding power of $x$:
$$G(x) = \left(\frac{x^2}{1 - x}\right)(1 + x + x^2 + x^3)\left(x^2(1 + x + x^2 + x^3 + x^4)\right) = \frac{x^4(1 + x + x^2 + x^3)(1 + x + x^2 + x^3 + x^4)}{1 - x}.$$

b) The coefficient of $x^6$ equals the coefficient of $x^2$ in $\dfrac{(1 + x + x^2 + x^3)(1 + x + x^2 + x^3 + x^4)}{1 - x}$. The numerator begins $1 + 2x + 3x^2 + \cdots$, so the coefficient of $x^2$ after dividing by $1 - x$ is $1 + 2 + 3 = 6$. Hence $a_6 = 6$.

Check by listing. For $x_3 = 2$ the pairs are $(x_1, x_2) = (4, 0), (3, 1), (2, 2)$. For $x_3 = 3$ they are $(3, 0), (2, 1)$. For $x_3 = 4$ only $(2, 0)$ remains. The total is 6.
