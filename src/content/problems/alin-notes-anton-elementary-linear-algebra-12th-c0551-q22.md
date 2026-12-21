---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 22
question_label: "9.4 Exercise T2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q22.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 554 / book p. 540)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

T2. For the given matrix $A$, use the steps in Example 2 to find matrices $U$, $\Sigma$, and $V^T$ in a singular value decomposition $A = U\Sigma V^T$.

**a.** $A = \begin{bmatrix} -2 & -1 & 2 \\ 2 & 1 & -2 \end{bmatrix}$

**b.** $A = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ -1 & 1 \end{bmatrix}$

## Hint

For each matrix: compute $A^T A$, find its eigenvalues and unit eigenvectors (these give $\Sigma$ and $V$), then compute $u_i = A\mathbf{v}_i/\sigma_i$ and extend to an orthonormal basis for $U$.

## Solution

**a.** $A = \begin{bmatrix} -2 & -1 & 2 \\ 2 & 1 & -2 \end{bmatrix}$ has rank $1$, with
$$
A^T A = \begin{bmatrix} 8 & 4 & -8 \\ 4 & 2 & -4 \\ -8 & -4 & 8 \end{bmatrix}
$$
whose only nonzero eigenvalue is $18$. Taking $\mathbf{v}_1 = \frac{1}{3}\begin{bmatrix} -2 \\ -1 \\ 2 \end{bmatrix}$, $\mathbf{v}_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}$, $\mathbf{v}_3 = \frac{1}{3\sqrt{2}}\begin{bmatrix} -1 \\ 4 \\ 1 \end{bmatrix}$ gives
$$
U = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}, \quad
\Sigma = \begin{bmatrix} 3\sqrt{2} & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \quad
V^T = \begin{bmatrix} -2/3 & -1/3 & 2/3 \\ 1/\sqrt{2} & 0 & 1/\sqrt{2} \\ -1/(3\sqrt{2}) & 4/(3\sqrt{2}) & 1/(3\sqrt{2}) \end{bmatrix}.
$$

**b.** $A = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ -1 & 1 \end{bmatrix}$ has $A^T A = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}$ with eigenvalues $3$ and $2$. Taking $\mathbf{v}_1 = \mathbf{e}_1$, $\mathbf{v}_2 = \mathbf{e}_2$ gives
$$
U = \begin{bmatrix} 1/\sqrt{3} & 0 & 2/\sqrt{6} \\ 1/\sqrt{3} & 1/\sqrt{2} & -1/\sqrt{6} \\ -1/\sqrt{3} & 1/\sqrt{2} & 1/\sqrt{6} \end{bmatrix}, \quad
\Sigma = \begin{bmatrix} \sqrt{3} & 0 \\ 0 & \sqrt{2} \\ 0 & 0 \end{bmatrix}, \quad
V^T = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.
$$
