---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q30"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 30
question_label: "Exercise 30"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $G(x)$ is the generating function for the sequence $\{a_k\}$, what is the generating function for each of these sequences?

a) $2a_0, 2a_1, 2a_2, 2a_3, \ldots$

b) $0, a_0, a_1, a_2, a_3, \ldots$ (assuming that terms follow the pattern of all but the first term)

c) $0, 0, 0, 0, a_2, a_3, \ldots$ (assuming that terms follow the pattern of all but the first four terms)

d) $a_2, a_3, a_4, \ldots$

e) $a_1, 2a_2, 3a_3, 4a_4, \ldots$ [Hint: Calculus required here.]

f) $a_0^2, 2a_0a_1, a_1^2 + 2a_0a_2, 2a_0a_3 + 2a_1a_2, 2a_0a_4 + 2a_1a_3 + a_2^2, \ldots$

## Hint

These are the standard operations on generating functions: scaling, shifting, truncating, differentiating, and multiplying.

## Solution

Write $G(x) = \sum_{k \ge 0} a_k x^k$.

a) $\sum 2a_k x^k = 2G(x)$.

b) $\sum_{k \ge 1} a_{k-1} x^k = x\sum_{k \ge 0} a_k x^k = xG(x)$.

c) The sequence is $b_0 = b_1 = b_2 = b_3 = 0$ and $b_n = a_{n-4}$ for $n \ge 4$, so the generating function is $x^4\sum_{m \ge 0} a_m x^m = x^4G(x)$.

d) $\sum_{k \ge 2} a_k x^{k-2} = \dfrac{G(x) - a_0 - a_1x}{x^2}$.

e) Since $G'(x) = \sum_{k \ge 1} k a_k x^{k-1}$, the sequence $a_1, 2a_2, 3a_3, \ldots$ has generating function $G'(x)$.

f) These are the coefficients of the Cauchy product $G(x)\cdot G(x)$: the coefficient of $x^n$ in $G(x)^2$ is $\sum_{k=0}^{n} a_k a_{n-k}$, which equals $a_0a_n + a_1a_{n-1} + \cdots + a_na_0$. The listed terms are exactly these sums, grouped symmetrically, for the first five values of $n$. Hence the generating function is $G(x)^2$.
