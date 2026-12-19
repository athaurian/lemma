---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 5
question_label: "Exercise 5"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 570 / book p. 549)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a closed form for the generating function for the sequence $\{a_n\}$, where

a) $a_n = 5$ for all $n = 0, 1, 2, \ldots$.

b) $a_n = 3^n$ for all $n = 0, 1, 2, \ldots$.

c) $a_n = 2$ for $n = 3, 4, 5, \ldots$ and $a_0 = a_1 = a_2 = 0$.

d) $a_n = 2n + 3$ for all $n = 0, 1, 2, \ldots$.

e) $a_n = \binom{8}{n}$ for all $n = 0, 1, 2, \ldots$.

f) $a_n = \binom{n + 4}{n}$ for all $n = 0, 1, 2, \ldots$.

## Hint

Use the basic series $1/(1-x)$, $1/(1-x)^2$, $1/(1-3x)$ and the binomial theorem, shifting by powers of $x$ when the sequence starts late.

## Solution

a) $G(x) = 5(1 + x + x^2 + \cdots) = \dfrac{5}{1 - x}.$

b) $G(x) = 1 + 3x + 9x^2 + \cdots = \dfrac{1}{1 - 3x}.$

c) The sequence is zero for $n = 0, 1, 2$ and $2$ afterwards:
$$G(x) = 2x^3 + 2x^4 + \cdots = \frac{2x^3}{1 - x}.$$

d) Using $\sum n x^n = x/(1-x)^2$:
$$G(x) = 2\sum_{n \ge 0} n x^n + 3\sum_{n \ge 0} x^n = \frac{2x}{(1 - x)^2} + \frac{3}{1 - x} = \frac{3 - x}{(1 - x)^2}.$$

e) These are the coefficients of $(1 + x)^8$:
$$G(x) = \sum_{n=0}^{8} \binom{8}{n} x^n = (1 + x)^8.$$

f) From the table of generating functions, $\dfrac{1}{(1 - x)^5} = \sum_{n \ge 0} \binom{n + 4}{4} x^n$, and $\binom{n+4}{n} = \binom{n+4}{4}$, so
$$G(x) = \frac{1}{(1 - x)^5}.$$
