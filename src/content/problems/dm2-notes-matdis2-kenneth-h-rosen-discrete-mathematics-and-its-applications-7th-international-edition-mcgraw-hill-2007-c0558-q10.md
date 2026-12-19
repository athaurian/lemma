---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q10"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 10
question_label: "Exercise 10"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q10.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 570 / book p. 549)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the coefficient of $x^9$ in the power series of each of these functions.

a) $(1 + x^3 + x^6 + x^9 + \cdots)^3$

b) $(x^2 + x^3 + x^4 + x^5 + x^6 + \cdots)^3$

c) $(x^3 + x^5 + x^6)(x^3 + x^4)(x + x^2 + x^3 + x^4 + \cdots)$

d) $(x + x^4 + x^7 + x^{10} + \cdots)(x^2 + x^4 + x^6 + x^8 + \cdots)$

e) $(1 + x + x^2)^3$

## Hint

As in the previous exercise, convert each factor into $x^m/(1 - x^k)$ form and count solutions of a linear equation.

## Solution

a) $1/(1 - x^3)^3$: need $3(e_1 + e_2 + e_3) = 9$, so $e_1 + e_2 + e_3 = 3$, giving $\binom{3 + 2}{2} = \binom{5}{2} = 10$.

b) $x^6/(1 - x)^3$: coefficient of $x^9$ is the coefficient of $x^3$ in $1/(1-x)^3$, namely $\binom{5}{2} = 10$.

c) The product is $x^7\,(1 + x^2 + x^3)(1 + x)/(1 - x)$. The coefficient of $x^9$ is the coefficient of $x^2$ in $(1 + x^2 + x^3)(1 + x)/(1 - x)$. Since $(1 + x^2 + x^3)(1 + x) = 1 + x + x^2 + 2x^3 + x^4$, the coefficient of $x^2$ after dividing by $1 - x$ is $1 + 1 + 1 = 3$.

d) The factors are $x/(1 - x^3)$ and $x^2/(1 - x^2)$, so the product is $\dfrac{x^3}{(1 - x^3)(1 - x^2)}$ and we need the coefficient of $x^6$ in $\dfrac{1}{(1 - x^3)(1 - x^2)}$: $3a + 2b = 6$ gives $(a, b) = (0, 3), (2, 0)$, so the coefficient is $2$.

e) $(1 + x + x^2)^3$ has degree $6$, so the coefficient of $x^9$ is $0$.
