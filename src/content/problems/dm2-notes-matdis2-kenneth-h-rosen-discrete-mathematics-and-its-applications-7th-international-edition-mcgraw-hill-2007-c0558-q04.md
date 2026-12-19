---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 4
question_label: "Exercise 4"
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

Find a closed form for the generating function for each of these sequences. (Assume a general form for the terms of the sequence, using the most obvious choice of such a sequence.)

a) $-1, -1, -1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, \ldots$

b) $1, 3, 9, 27, 81, 243, 729, \ldots$

c) $0, 0, 3, -3, 3, -3, 3, -3, \ldots$

d) $1, 2, 1, 1, 1, 1, 1, 1, 1, \ldots$

e) $\binom{7}{0}, 2\binom{7}{1}, 2^2\binom{7}{2}, \ldots, 2^7\binom{7}{7}, 0, 0, 0, 0, \ldots$

f) $-3, 3, -3, 3, -3, 3, \ldots$

g) $0, 1, -2, 4, -8, 16, -32, 64, \ldots$

h) $1, 0, 1, 0, 1, 0, 1, 0, \ldots$

## Hint

Match each sequence to a geometric series $\sum a r^n x^n$, a finite polynomial, or a shifted series, and use $1/(1 - r) = 1 + r + r^2 + \cdots$.

## Solution

a) Seven terms equal to $-1$ and then zeros:
$$G(x) = -(1 + x + \cdots + x^6) = -\frac{1 - x^7}{1 - x}.$$

b) Consecutive powers of $3$:
$$G(x) = 1 + 3x + 9x^2 + \cdots = \frac{1}{1 - 3x}.$$

c) Starting at index $2$, the terms alternate $3, -3, 3, -3, \ldots$:
$$G(x) = 3x^2 - 3x^3 + 3x^4 - \cdots = 3x^2(1 - x + x^2 - \cdots) = \frac{3x^2}{1 + x}.$$

d) The sequence is $1, 2$ followed by all ones:
$$G(x) = 1 + 2x + x^2 + x^3 + \cdots = 1 + x + \frac{1}{1 - x} = \frac{1 + x - x^2}{1 - x}.$$
(Check: $1 + x + \frac{1}{1-x} = 1 + x + 1 + x + x^2 + \cdots = 1 + 2x + x^2 + x^3 + \cdots$.)

e) These are the coefficients of $(1 + 2x)^7$:
$$G(x) = \sum_{k=0}^{7} \binom{7}{k}(2x)^k = (1 + 2x)^7.$$

f) Alternating geometric series:
$$G(x) = -3 + 3x - 3x^2 + 3x^3 - \cdots = \frac{-3}{1 + x}.$$

g) Starting at index $1$, the terms are $x(-2x)^{n-1}$ patterns:
$$G(x) = x - 2x^2 + 4x^3 - 8x^4 + \cdots = x(1 - 2x + 4x^2 - \cdots) = \frac{x}{1 + 2x}.$$

h) Only even powers survive:
$$G(x) = 1 + x^2 + x^4 + \cdots = \frac{1}{1 - x^2}.$$
