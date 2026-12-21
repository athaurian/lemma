---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 19
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q138.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 542)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Technology.

Use your technology utility to duplicate the computations in Example 3.

## Hint

Example 3 applies the power method with maximum entry scaling to $A = \begin{bmatrix} 3 & 2 \\ 2 & 3 \end{bmatrix}$ starting from $x_0 = (1, 0)$.

## Solution

Reproducing the iterations of Example 3:

| $k$ | $x_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(1, 0.66667)$ | $4.84615$ |
| 2 | $(1, 0.92308)$ | $4.99361$ |
| 3 | $(1, 0.98413)$ | $4.99974$ |
| 4 | $(1, 0.99681)$ | $4.99999$ |
| 5 | $(1, 0.99936)$ | $5.00000$ |

The scaled iterates converge to the eigenvector $(1, 1)$ (largest component 1) and the dominant eigenvalue $5$.
