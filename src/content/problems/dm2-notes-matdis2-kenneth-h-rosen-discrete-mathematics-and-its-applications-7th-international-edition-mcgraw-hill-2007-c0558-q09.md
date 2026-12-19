---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 9
question_label: "Exercise 9"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q09.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 570 / book p. 549)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the coefficient of $x^{10}$ in the power series of each of these functions.

a) $(1 + x^5 + x^{10} + x^{15} + \cdots)^3$

b) $(x^3 + x^4 + x^5 + x^6 + x^7 + \cdots)^3$

c) $(x^4 + x^5 + x^6)(x^3 + x^4 + x^5 + x^6 + x^7)(1 + x + x^2 + x^3 + x^4 + \cdots)$

d) $(x^2 + x^4 + x^6 + x^8 + \cdots)(x^3 + x^6 + x^9 + \cdots)(x^4 + x^8 + x^{12} + \cdots)$

e) $(1 + x^2 + x^4 + x^6 + x^8 + \cdots)(1 + x^4 + x^8 + x^{12} + \cdots)(1 + x^6 + x^{12} + x^{18} + \cdots)$

## Hint

Rewrite each product as $x^m$ times factors $1/(1 - x^k)$, then count the nonnegative solutions of the resulting linear equation.

## Solution

a) The product is $1/(1 - x^5)^3$. A term $x^{10}$ corresponds to $5(e_1 + e_2 + e_3) = 10$, so $e_1 + e_2 + e_3 = 2$. This has $\binom{2 + 3 - 1}{2} = \binom{4}{2} = 6$ solutions.

b) The product is $x^9/(1 - x)^3$. The coefficient of $x^{10}$ is the coefficient of $x$ in $1/(1-x)^3 = \sum_k \binom{k+2}{2}x^k$, namely $\binom{3}{2} = 3$.

c) Factor out the smallest power of each factor:
$$x^4(1 + x + x^2)\cdot x^3(1 + x + x^2 + x^3 + x^4)\cdot\frac{1}{1 - x} = x^7\,\frac{(1 + x + x^2)(1 + x + x^2 + x^3 + x^4)}{1 - x}.$$
The coefficient of $x^{10}$ is the coefficient of $x^3$ in the quotient. The numerator has coefficients $1, 2, 3, 3$ for $x^0, \ldots, x^3$, so the coefficient of $x^3$ in the quotient is $1 + 2 + 3 + 3 = 9$.

d) The product is $\dfrac{x^9}{(1 - x^2)(1 - x^3)(1 - x^4)}$, since $x^2 + x^4 + \cdots = x^2/(1 - x^2)$ and similarly for $x^3$ and $x^4$. The coefficient of $x^{10}$ is the coefficient of $x$ in $1/((1-x^2)(1-x^3)(1-x^4))$, which is $0$: no combination of $2, 3, 4$ sums to $1$.

e) The product is $\dfrac{1}{(1 - x^2)(1 - x^4)(1 - x^6)}$. We need $2a + 4b + 6c = 10$, that is $a + 2b + 3c = 5$. The solutions are: $c = 0$ with $(a, b) = (5, 0), (3, 1), (1, 2)$, and $c = 1$ with $(a, b) = (2, 0), (0, 1)$. Hence the coefficient is $5$.
