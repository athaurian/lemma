---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q122.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, apply the power method with Euclidean scaling to the matrix $A$, starting with $x_0$ and stopping at $x_4$. Compare the resulting approximations to the exact values of the dominant eigenvalue and the corresponding unit eigenvector.

$$A = \begin{bmatrix} 5 & -1 \\ -1 & -1 \end{bmatrix}, \quad x_0 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$$

## Hint

Iterate $x_k = \frac{Ax_{k-1}}{\|Ax_{k-1}\|}$ and approximate the eigenvalue by the Rayleigh quotient $Ax_k \cdot x_k$.

## Solution

Starting with $x_0 = (1, 0)$ and normalizing each $Ax_{k-1}$:

| $k$ | $x_k$ | $\lambda^{(k)} = Ax_k \cdot x_k$ |
| --- | --- | --- |
| 1 | $(0.980581, -0.196116)$ | $5.15385$ |
| 2 | $(0.988372, -0.152057)$ | $5.16185$ |
| 3 | $(0.986789, -0.162010)$ | $5.16226$ |
| 4 | $(0.987154, -0.159771)$ | $5.16228$ |

The exact eigenvalues are $2 \pm \sqrt{10}$, so the dominant one is $2 + \sqrt{10} \approx 5.16228$ with unit eigenvector proportional to $(1, 3 - \sqrt{10}) \approx (0.98715, -0.16022)$. The approximation $x_4$ already agrees to about three decimal places.
