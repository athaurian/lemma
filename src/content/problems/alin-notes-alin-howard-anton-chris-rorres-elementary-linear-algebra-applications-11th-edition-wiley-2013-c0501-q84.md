---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 19
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 523 / book p. 509)"
rubric_files: []
references:
  - kind: example
    label: "Example 3"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 520
    excerpt: |
      Apply the power method with maximum entry scaling to $A = \begin{bmatrix} 3 & 2 \\ 2 & 3 \end{bmatrix}$ with $\mathbf{x}_0 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$.
has_diagram: false
---

## Problem

Use your technology utility to duplicate the computations in Example 3.

## Hint

Iterate $\mathbf{x}_k = A\mathbf{x}_{k-1}/\max(A\mathbf{x}_{k-1})$ for $A = \begin{bmatrix} 3 & 2 \\ 2 & 3 \end{bmatrix}$ from $\mathbf{x}_0 = (1, 0)$, and compute the Rayleigh quotient.

## Solution

A short program reproduces the table of Example 3, rounded to five decimals:

| $k$ | $\mathbf{x}_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(1, 0.66667)$ | 4.84615 |
| 2 | $(1, 0.92308)$ | 4.99361 |
| 3 | $(1, 0.98413)$ | 4.99974 |
| 4 | $(1, 0.99681)$ | 4.99999 |
| 5 | $(1, 0.99936)$ | 5.00000 |

The exact dominant eigenvalue is $5$ with eigenvector $(1,1)$, and the maximum entry scaling produces iterates whose largest entry is $1$, as the book's table shows.
