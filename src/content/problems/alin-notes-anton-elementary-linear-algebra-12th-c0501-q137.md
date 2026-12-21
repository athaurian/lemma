---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 18
question_label: "T1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q137.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 542)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Technology.

Use your technology utility to duplicate the computations in Example 2.

## Hint

Example 2 applies the power method with Euclidean scaling to $A = \begin{bmatrix} 3 & 2 \\ 2 & 3 \end{bmatrix}$ starting from $x_0 = (1, 0)$.

## Solution

Reproducing the iterations of Example 2:

| $k$ | $x_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(0.83205, 0.55470)$ | $4.84615$ |
| 2 | $(0.73480, 0.67828)$ | $4.99361$ |
| 3 | $(0.71274, 0.70143)$ | $4.99974$ |
| 4 | $(0.70824, 0.70597)$ | $4.99999$ |
| 5 | $(0.70733, 0.70688)$ | $5.00000$ |

The iterates converge to the unit dominant eigenvector $\frac{1}{\sqrt{2}}(1, 1) \approx (0.707107, 0.707107)$ and the dominant eigenvalue $5$.
