---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q106.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

Let

$$A = \begin{bmatrix} 2 & 1 & -1 \\ -2 & -1 & 2 \\ 2 & 1 & 0 \end{bmatrix}.$$

(a) Find an $LU$-decomposition of $A$.

(b) Express $A$ in the form $A = L_1DU_1$, where $L_1$ is lower triangular with 1's along the main diagonal, $U_1$ is upper triangular, and $D$ is a diagonal matrix.

(c) Express $A$ in the form $A = L_2U_2$, where $L_2$ is lower triangular with 1's along the main diagonal and $U_2$ is upper triangular.

## Hint

Reduce $A$ to row echelon form without row interchanges. Note that the second pivot is zero because $A$ is singular.

## Solution

Reducing $A$: $R_2 + R_1 = (0, 0, 1)$, $R_3 - R_1 = (0, 0, 1)$, and then $R_3 - R_2 = (0, 0, 0)$. The multipliers are $-1$, $1$, and $1$, so

(a)

$$A = LU = \begin{bmatrix} 2 & 0 & 0 \\ -2 & 1 & 0 \\ 2 & 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1/2 & -1/2 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}.$$

(b) Factoring the diagonal of $L$ into $D$:

$$A = L_1DU_1 = \begin{bmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix}\begin{bmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1/2 & -1/2 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}.$$

(The second diagonal entry of $U_1$ is zero because $A$ is singular, so a strict $LDU$ with unit upper triangular $U_1$ does not exist here.)

(c)

$$A = L_2U_2 = \begin{bmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix}\begin{bmatrix} 2 & 1 & -1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}.$$
