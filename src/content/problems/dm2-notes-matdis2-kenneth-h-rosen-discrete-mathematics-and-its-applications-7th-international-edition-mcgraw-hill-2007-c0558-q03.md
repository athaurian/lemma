---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 3
question_label: "Exercise 3"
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

In Exercises 3-8, by a **closed form** we mean an algebraic expression not involving a summation over a range of values or the use of ellipses.

Find a closed form for the generating function for each of these sequences. (For each sequence, use the most obvious choice of a sequence that follows the pattern of the initial terms listed.)

a) $0, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, \ldots$

b) $0, 0, 0, 1, 1, 1, 1, 1, 1, \ldots$

c) $0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, \ldots$

d) $2, 4, 8, 16, 32, 64, 128, 256, \ldots$

e) $\binom{7}{0}, \binom{7}{1}, \binom{7}{2}, \ldots, \binom{7}{7}, 0, 0, 0, 0, 0, \ldots$

f) $2, -2, 2, -2, 2, -2, 2, -2, \ldots$

g) $1, 1, 0, 1, 1, 1, 1, 1, 1, 1, \ldots$

h) $0, 0, 0, 1, 2, 3, 4, \ldots$

## Hint

Recognize each sequence as coefficients of a geometric series, a finite polynomial, or a binomial expansion, and shift (multiply by a power of $x$) where the first nonzero term starts late.

## Solution

a) The nonzero terms are $2x + 2x^2 + \cdots + 2x^6$, so
$$G(x) = 2x(1 + x + \cdots + x^5) = \frac{2x(1 - x^6)}{1 - x}.$$

b) The terms equal $1$ from index $3$ onward:
$$G(x) = x^3 + x^4 + x^5 + \cdots = \frac{x^3}{1 - x}.$$

c) The ones occur at indices $1, 4, 7, \ldots$:
$$G(x) = x + x^4 + x^7 + \cdots = \frac{x}{1 - x^3}.$$

d) The term at index $n$ is $2^{n+1}$:
$$G(x) = 2 + 4x + 8x^2 + \cdots = \frac{2}{1 - 2x}.$$

e) These are the coefficients of $(1 + x)^7$:
$$G(x) = \binom{7}{0} + \binom{7}{1}x + \cdots + \binom{7}{7}x^7 = (1 + x)^7.$$

f) Alternating signs:
$$G(x) = 2 - 2x + 2x^2 - 2x^3 + \cdots = \frac{2}{1 + x}.$$

g) The sequence has $a_0 = a_1 = 1$, $a_2 = 0$, and $a_n = 1$ for $n \ge 3$:
$$G(x) = 1 + x + x^3 + x^4 + \cdots = 1 + x + \frac{x^3}{1 - x}.$$

h) The term at index $n \ge 3$ is $n - 2$:
$$G(x) = x^3 + 2x^4 + 3x^5 + \cdots = x^3(1 + 2x + 3x^2 + \cdots) = \frac{x^3}{(1 - x)^2}.$$
