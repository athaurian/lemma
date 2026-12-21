---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q87.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the matrices

$$\begin{bmatrix} 1 & 1 \\ -1 & 4 \end{bmatrix} \quad \text{and} \quad \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$$

are similar but that

$$\begin{bmatrix} 3 & 1 \\ -6 & -2 \end{bmatrix} \quad \text{and} \quad \begin{bmatrix} -1 & 2 \\ 1 & 0 \end{bmatrix}$$

are not.

## Hint

Two $2 \times 2$ matrices with the same trace and determinant (and distinct eigenvalues) are similar. A difference in trace rules similarity out.

## Solution

First pair: both have trace $5$ and determinant $5$, so both have the same characteristic polynomial $\lambda^2 - 5\lambda + 5$. Its discriminant $5$ is nonzero, so both matrices have two distinct eigenvalues and are therefore diagonalizable with the same diagonal form. Hence they are similar.

Second pair: $\operatorname{tr}\begin{bmatrix} 3 & 1 \\ -6 & -2 \end{bmatrix} = 1$ while $\operatorname{tr}\begin{bmatrix} -1 & 2 \\ 1 & 0 \end{bmatrix} = -1$. Since the trace is a similarity invariant, the two matrices are not similar.
