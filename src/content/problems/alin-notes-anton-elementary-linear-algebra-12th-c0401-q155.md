---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 155
question_label: "7.3 Technology Exercise T1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q155.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

T1. Find an orthogonal matrix $P$ such that $P^{T}AP$ is diagonal.
$$A = \begin{bmatrix} -2 & 1 & 1 & 1 \\ 1 & -2 & 1 & 1 \\ 1 & 1 & -2 & 1 \\ 1 & 1 & 1 & -2 \end{bmatrix}$$

## Hint

Observe that $A = J - 3I$, where $J$ is the all-ones matrix. The eigenvectors of $J$ are known explicitly, so complete them to an orthonormal basis.

## Solution

Write $A = J - 3I$, where $J$ is the $4 \times 4$ matrix of all 1's. The matrix $J$ has eigenvalue $4$ with eigenvector $\mathbf{1} = (1, 1, 1, 1)$ and eigenvalue $0$ with multiplicity $3$ on the hyperplane $x_1 + x_2 + x_3 + x_4 = 0$. Hence $A$ has eigenvalue $1$ (once) and $-3$ (three times).

Choose an orthonormal basis of each eigenspace:
$$\frac{1}{2}\begin{bmatrix} 1 \\ 1 \\ 1 \\ 1 \end{bmatrix} \text{ for } \lambda = 1, \qquad \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \\ 0 \\ 0 \end{bmatrix}, \quad \frac{1}{\sqrt{6}}\begin{bmatrix} 1 \\ 1 \\ -2 \\ 0 \end{bmatrix}, \quad \frac{1}{\sqrt{12}}\begin{bmatrix} 1 \\ 1 \\ 1 \\ -3 \end{bmatrix} \text{ for } \lambda = -3.$$
With these as columns,
$$P = \begin{bmatrix} 1/2 & 1/\sqrt{2} & 1/\sqrt{6} & 1/\sqrt{12} \\ 1/2 & -1/\sqrt{2} & 1/\sqrt{6} & 1/\sqrt{12} \\ 1/2 & 0 & -2/\sqrt{6} & 1/\sqrt{12} \\ 1/2 & 0 & 0 & -3/\sqrt{12} \end{bmatrix},$$
and $P$ is orthogonal with
$$P^{T}AP = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & -3 & 0 & 0 \\ 0 & 0 & -3 & 0 \\ 0 & 0 & 0 & -3 \end{bmatrix}.$$
