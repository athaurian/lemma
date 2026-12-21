---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 18
question_label: "T1"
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
    label: "Example 2"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 517
    excerpt: |
      Apply the power method with Euclidean scaling to $A = \begin{bmatrix} 3 & 2 \\ 2 & 3 \end{bmatrix}$ with $\mathbf{x}_0 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$.
has_diagram: false
---

## Problem

Use your technology utility to duplicate the computations in Example 2.

## Hint

Iterate $\mathbf{x}_k = A\mathbf{x}_{k-1}/\lVert A\mathbf{x}_{k-1}\rVert$ for $A = \begin{bmatrix} 3 & 2 \\ 2 & 3 \end{bmatrix}$ from $\mathbf{x}_0 = (1, 0)$, and compute $\lambda^{(k)} = (A\mathbf{x}_k) \cdot \mathbf{x}_k$.

## Solution

A short program reproduces the table of Example 2, rounded to five decimals:

| $k$ | $\mathbf{x}_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(0.83205, 0.55470)$ | 4.84615 |
| 2 | $(0.73480, 0.67828)$ | 4.99361 |
| 3 | $(0.71274, 0.70143)$ | 4.99974 |
| 4 | $(0.70824, 0.70597)$ | 4.99999 |
| 5 | $(0.70733, 0.70688)$ | 5.00000 |

Here $A$ has eigenvalues $5$ and $1$, with unit dominant eigenvector $(1,1)/\sqrt{2} \approx (0.70711, 0.70711)$. The utility reproduces the book's values: $\lambda^{(5)}$ is accurate to five decimals and $\mathbf{x}_5$ to three decimals.
