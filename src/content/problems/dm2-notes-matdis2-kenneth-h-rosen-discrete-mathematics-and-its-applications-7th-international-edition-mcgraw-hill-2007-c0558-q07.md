---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 7
question_label: "Exercise 7"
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

For each of these generating functions, provide a closed formula for the sequence it determines.

a) $(3x - 4)^3$

b) $(x^3 + 1)^3$

c) $1/(1 - 5x)$

d) $x^3/(1 + 3x)$

e) $x^2 + 3x + 7 + (1/(1 - x^2))$

f) $(x^4/(1 - x^4)) - x^3 - x^2 - x - 1$

g) $x^2/(1 - x)^2$

h) $2e^{2x}$

## Hint

Expand each function into a power series and read off the coefficient of $x^n$. For (h) remember $e^{2x} = \sum (2x)^n/n!$.

## Solution

a) $(3x - 4)^3 = 27x^3 - 108x^2 + 144x - 64$, so $a_0 = -64$, $a_1 = 144$, $a_2 = -108$, $a_3 = 27$, and $a_n = 0$ for $n \ge 4$.

b) $(x^3 + 1)^3 = 1 + 3x^3 + 3x^6 + x^9$, so $a_0 = 1$, $a_3 = 3$, $a_6 = 3$, $a_9 = 1$, and $a_n = 0$ otherwise.

c) $1/(1 - 5x) = \sum_{n \ge 0} 5^n x^n$, so $a_n = 5^n$.

d) $\dfrac{x^3}{1 + 3x} = x^3 \sum_{k \ge 0} (-3)^k x^k = \sum_{n \ge 3} (-3)^{n-3} x^n$, so $a_n = (-3)^{n-3}$ for $n \ge 3$ and $a_n = 0$ for $n < 3$.

e) Since $1/(1 - x^2) = 1 + x^2 + x^4 + \cdots$:
$$a_0 = 7 + 1 = 8, \quad a_1 = 3, \quad a_2 = 1 + 1 = 2,$$
and for $n \ge 3$, $a_n = 1$ when $n$ is even and $a_n = 0$ when $n$ is odd.

f) Since $x^4/(1 - x^4) = x^4 + x^8 + x^{12} + \cdots$:
$$a_0 = a_1 = a_2 = a_3 = -1,$$
and for $n \ge 4$, $a_n = 1$ when $4 \mid n$ and $a_n = 0$ otherwise.

g) $\dfrac{x^2}{(1 - x)^2} = x^2 \sum_{k \ge 0} (k + 1)x^k = \sum_{n \ge 2} (n - 1)x^n$, so $a_n = n - 1$ for $n \ge 2$ and $a_n = 0$ for $n = 0, 1$.

h) $2e^{2x} = 2\sum_{n \ge 0} \dfrac{(2x)^n}{n!} = \sum_{n \ge 0} \dfrac{2^{n+1}}{n!} x^n$, so $a_n = \dfrac{2^{n+1}}{n!}$.
