---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 115
question_label: "7.2 Technology Exercise T2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q115.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the given matrix $A$, find orthonormal bases for the eigenspaces of $A$, and use those basis vectors to construct an orthogonal matrix $P$ for which $P^TAP$ is diagonal.

$$A = \begin{bmatrix} -4 & 2 & -2 \\ 2 & -7 & 4 \\ -2 & 4 & -7 \end{bmatrix}$$

## Hint

Compute $\det(\lambda I - A) = (\lambda + 3)^2(\lambda + 12)$. The eigenspace for $\lambda = -3$ is two-dimensional, so apply Gram–Schmidt to its basis before normalizing.

## Solution

$$\det(\lambda I - A) = (\lambda + 3)^2(\lambda + 12),$$
so the eigenvalues are $\lambda = -12$ and $\lambda = -3$ (twice).

For $\lambda = -12$, solve $(A + 12I)\mathbf{x} = \mathbf{0}$. A basis is $(1,-2,2)^T$, so
$$\mathbf{u}_1 = \frac{1}{3}\begin{bmatrix} 1 \\ -2 \\ 2 \end{bmatrix}.$$

For $\lambda = -3$, solve $(A + 3I)\mathbf{x} = \mathbf{0}$, which reduces to $x - 2y + 2z = 0$. A basis is $(2,1,0)^T$, $(-2,0,1)^T$. Gram–Schmidt gives
$$\mathbf{u}_2 = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \\ 0 \end{bmatrix}, \qquad \mathbf{u}_3 = \frac{1}{3\sqrt{5}}\begin{bmatrix} -2 \\ 4 \\ 5 \end{bmatrix}.$$

Hence
$$P = \begin{bmatrix} 1/3 & 2/\sqrt{5} & -2/(3\sqrt{5}) \\ -2/3 & 1/\sqrt{5} & 4/(3\sqrt{5}) \\ 2/3 & 0 & 5/(3\sqrt{5}) \end{bmatrix}, \qquad P^TAP = \begin{bmatrix} -12 & 0 & 0 \\ 0 & -3 & 0 \\ 0 & 0 & -3 \end{bmatrix}.$$
