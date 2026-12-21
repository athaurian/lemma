---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.11 (Computed Tomography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1011"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q32.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 637 / book p. 623)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 1(b)"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q31"
has_diagram: false
---

## Problem

Use the result of Exercise 1(b) to find $x_3^{(1)}, x_3^{(2)}, \ldots, x_3^{(6)}$ to five decimal places in Example 1 using the following initial points:

(a) $x_0 = (0, 0)$  (b) $x_0 = (1, 1)$  (c) $x_0 = (148, -15)$

## Hint

Iterate the pair
$$x_{31}^{(p)} = \frac{1}{20}\left[28 + x_{31}^{(p-1)} - x_{32}^{(p-1)}\right], \qquad x_{32}^{(p)} = \frac{1}{20}\left[24 + 3x_{31}^{(p-1)} - 3x_{32}^{(p-1)}\right]$$
with $(x_{31}^{(0)}, x_{32}^{(0)}) = x_0$.

## Solution

Starting from $(x_{31}^{(0)}, x_{32}^{(0)}) = x_0$ and iterating the pair from Exercise 1(b):

**(a)** $x_0 = (0, 0)$:

| $p$ | $x_{31}^{(p)}$ | $x_{32}^{(p)}$ |
| --- | --- | --- |
| 1 | 1.40000 | 1.20000 |
| 2 | 1.41000 | 1.23000 |
| 3 | 1.40900 | 1.22700 |
| 4 | 1.40910 | 1.22730 |
| 5 | 1.40909 | 1.22727 |
| 6 | 1.40909 | 1.22727 |

**(b)** $x_0 = (1, 1)$:

| $p$ | $x_{31}^{(p)}$ | $x_{32}^{(p)}$ |
| --- | --- | --- |
| 1 | 1.40000 | 1.20000 |
| 2 | 1.41000 | 1.23000 |
| 3 | 1.40900 | 1.22700 |
| 4 | 1.40910 | 1.22730 |
| 5 | 1.40909 | 1.22727 |
| 6 | 1.40909 | 1.22727 |

**(c)** $x_0 = (148, -15)$:

| $p$ | $x_{31}^{(p)}$ | $x_{32}^{(p)}$ |
| --- | --- | --- |
| 1 | 9.55000 | 25.65000 |
| 2 | 0.59500 | -1.21500 |
| 3 | 1.49050 | 1.47150 |
| 4 | 1.40095 | 1.20285 |
| 5 | 1.40991 | 1.22972 |
| 6 | 1.40901 | 1.22703 |

All three sequences converge to the limit point $\mathbf{x}_3^* = (31/22, 27/22) \approx (1.40909, 1.22727)$.
