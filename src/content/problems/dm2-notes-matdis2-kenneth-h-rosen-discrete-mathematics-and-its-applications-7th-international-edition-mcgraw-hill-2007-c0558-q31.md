---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q31"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 31
question_label: "Exercise 31"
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

a) $0, 0, 0, a_3, a_4, a_5, \ldots$ (assuming that terms follow the pattern of all but the first three terms)

b) $a_0, 0, a_1, 0, a_2, 0, \ldots$

c) $0, 0, 0, 0, a_0, a_1, a_2, \ldots$ (assuming that terms follow the pattern of all but the first four terms)

d) $a_0, 2a_1, 4a_2, 8a_3, 16a_4, \ldots$

e) $0, a_0, a_1/2, a_2/3, a_3/4, \ldots$ [Hint: Calculus required here.]

f) $a_0, a_0 + a_1, a_0 + a_1 + a_2, a_0 + a_1 + a_2 + a_3, \ldots$

## Hint

Use truncation, substituting $x^2$ or $2x$ for $x$, term-by-term integration, and the prefix-sum identity $\sum b_n x^n = G(x)/(1 - x)$ for partial sums.

## Solution

Write $G(x) = \sum_{k \ge 0} a_k x^k$.

a) Removing the first three terms: $G(x) - a_0 - a_1x - a_2x^2$.

b) Keeping only even-index terms: $G(x^2) = a_0 + a_1x^2 + a_2x^4 + \cdots$, so the sequence $a_0, 0, a_1, 0, a_2, 0, \ldots$ has generating function $G(x^2)$.

c) Shifting by four: $x^4G(x)$.

d) $\sum_{k \ge 0} a_k (2x)^k = G(2x)$.

e) Since $\int_0^x G(t)\,dt = \sum_{k \ge 0} \dfrac{a_k}{k+1}x^{k+1} = a_0x + \dfrac{a_1}{2}x^2 + \dfrac{a_2}{3}x^3 + \cdots$, the sequence $0, a_0, a_1/2, a_2/3, \ldots$ has generating function $\int_0^x G(t)\,dt$.

f) The $n$-th term is $s_n = a_0 + \cdots + a_n$ with generating function $\sum_n s_n x^n = \dfrac{G(x)}{1 - x}$, by the convolution with $1 + x + x^2 + \cdots$.
