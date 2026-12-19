---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 8
question_label: "Exercise 8"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 570 / book p. 549)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For each of these generating functions, provide a closed formula for the sequence it determines.

a) $(x^2 + 1)^3$

b) $(3x - 1)^3$

c) $1/(1 - 2x^2)$

d) $x^2/(1 - x)^3$

e) $x - 1 + (1/(1 - 3x))$

f) $(1 + x^3)/(1 + x)^3$

g) $x/(1 + x + x^2)$

h) $e^{3x} - 1$

## Hint

For (f) use $1 + x^3 = (1 + x)(1 - x + x^2)$. For (g) multiply by $(1 - x)$ to get $x(1-x)/(1-x^3)$. For (h) expand $e^{3x}$.

## Solution

a) $(x^2 + 1)^3 = 1 + 3x^2 + 3x^4 + x^6$, so $a_0 = 1$, $a_2 = 3$, $a_4 = 3$, $a_6 = 1$, and $a_n = 0$ otherwise.

b) $(3x - 1)^3 = 27x^3 - 27x^2 + 9x - 1$, so $a_0 = -1$, $a_1 = 9$, $a_2 = -27$, $a_3 = 27$, and $a_n = 0$ for $n \ge 4$.

c) $\dfrac{1}{1 - 2x^2} = \sum_{k \ge 0} 2^k x^{2k}$, so $a_{2k} = 2^k$ and $a_{2k+1} = 0$.

d) $\dfrac{x^2}{(1 - x)^3} = x^2 \sum_{k \ge 0} \binom{k+2}{2}x^k = \sum_{n \ge 2} \binom{n}{2} x^n$, so $a_n = \binom{n}{2} = \dfrac{n(n-1)}{2}$ for $n \ge 2$ and $a_n = 0$ for $n = 0, 1$.

e) $x - 1 + \sum_{n \ge 0} 3^n x^n$ gives $a_0 = -1 + 1 = 0$, $a_1 = 1 + 3 = 4$, and $a_n = 3^n$ for $n \ge 2$.

f) $\dfrac{1 + x^3}{(1 + x)^3} = \dfrac{(1 + x)(1 - x + x^2)}{(1 + x)^3} = \dfrac{1 - x + x^2}{(1 + x)^2}$.
Since $\dfrac{1}{(1 + x)^2} = \sum_{n \ge 0} (-1)^n (n + 1)x^n$, multiplying by $1 - x + x^2$ gives, for $n \ge 1$,
$$a_n = (-1)^n(n+1) - (-1)^{n-1}n + (-1)^{n-2}(n-1) = (-1)^n\,3n,$$
and $a_0 = 1$. So $a_0 = 1$ and $a_n = 3n(-1)^n$ for $n \ge 1$.

g) $\dfrac{x}{1 + x + x^2} = \dfrac{x(1 - x)}{1 - x^3} = (x - x^2)\sum_{k \ge 0} x^{3k}$.
So $a_n = 1$ when $n \equiv 1 \pmod 3$, $a_n = -1$ when $n \equiv 2 \pmod 3$, and $a_n = 0$ when $n \equiv 0 \pmod 3$.

h) $e^{3x} - 1 = \sum_{n \ge 1} \dfrac{(3x)^n}{n!}$, so $a_0 = 0$ and $a_n = \dfrac{3^n}{n!}$ for $n \ge 1$.
