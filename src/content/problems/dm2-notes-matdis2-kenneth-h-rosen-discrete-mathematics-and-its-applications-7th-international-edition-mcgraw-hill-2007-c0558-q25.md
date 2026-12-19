---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q25"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 25
question_label: "Exercise 25"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q25.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Explain how generating functions can be used to find the number of ways in which postage of $r$ cents can be pasted on an envelope using 3-cent, 4-cent, and 20-cent stamps.

a) Assume that the order the stamps are pasted on does not matter.

b) Assume that the stamps are pasted in a row and the order in which they are pasted on matters.

c) Use your answer to part (a) to determine the number of ways 46 cents of postage can be pasted on an envelope using 3-cent, 4-cent, and 20-cent stamps when the order the stamps are pasted on does not matter. (Use of a computer algebra program is advised.)

d) Use your answer to part (b) to determine the number of ways 46 cents of postage can be pasted in a row on an envelope using 3-cent, 4-cent, and 20-cent stamps when the order in which the stamps are pasted on matters. (Use of a computer algebra program is advised.)

## Hint

With order irrelevant, each stamp value $d$ contributes $1 + x^d + x^{2d} + \cdots$. With order relevant, a sequence of stamps is a word over the alphabet $\{3, 4, 20\}$, which gives $1/(1 - x^3 - x^4 - x^{20})$.

## Solution

a) A choice of $a$ 3-cent, $b$ 4-cent, and $c$ 20-cent stamps contributes $x^{3a + 4b + 20c}$. Summing over all choices:
$$G(x) = \frac{1}{(1 - x^3)(1 - x^4)(1 - x^{20})},$$
and the number of ways is the coefficient of $x^r$.

b) A row of stamps is a sequence $(s_1, \ldots, s_k)$ with each $s_i \in \{3, 4, 20\}$ and $\sum s_i = r$. Each position contributes $x^3 + x^4 + x^{20}$, so
$$G(x) = 1 + (x^3 + x^4 + x^{20}) + (x^3 + x^4 + x^{20})^2 + \cdots = \frac{1}{1 - x^3 - x^4 - x^{20}},$$
and the number of ways is the coefficient of $x^r$.

c) We need the coefficient of $x^{46}$ in $1/((1 - x^3)(1 - x^4)(1 - x^{20}))$, that is, the number of solutions of $3a + 4b + 20c = 46$. For $c = 2$ we have $(a, b) = (2, 0)$. For $c = 1$ we have $(6, 2)$ and $(2, 5)$. For $c = 0$ we have $(14, 1)$, $(10, 4)$, $(6, 7)$, $(2, 10)$. The total is $7$.

d) Let $f(r)$ be the coefficient. From the denominator, $f(r) = f(r - 3) + f(r - 4) + f(r - 20)$ with $f(0) = 1$ and $f(r) = 0$ for $r < 0$. Computing up to $r = 46$ gives $f(46) = 3224$.
