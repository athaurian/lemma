---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 109
question_label: "7.2 Exercise 28"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Prove that if $\mathbf{v}$ is any $n \times 1$ matrix and $I$ is the $n \times n$ identity matrix, then $I - \mathbf{v}\mathbf{v}^T$ is orthogonally diagonalizable.

b. Find a matrix $P$ that orthogonally diagonalizes $I - \mathbf{v}\mathbf{v}^T$ if
$$\mathbf{v} = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}.$$

## Hint

For part (a), check symmetry and use the spectral theorem. For part (b), compute $\mathbf{v}\mathbf{v}^T$ and find the eigenvalues $-1$ and $1$.

## Solution

**a.** Let $M = I - \mathbf{v}\mathbf{v}^T$. Then
$$M^T = I^T - (\mathbf{v}\mathbf{v}^T)^T = I - \mathbf{v}\mathbf{v}^T = M,$$
so $M$ is symmetric. Since $M$ has real entries, Theorem 7.2.1 shows that $M$ is orthogonally diagonalizable.

**b.** With $\mathbf{v} = (1,0,1)^T$,
$$\mathbf{v}\mathbf{v}^T = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 0 & 0 \\ 1 & 0 & 1 \end{bmatrix}, \qquad M = I - \mathbf{v}\mathbf{v}^T = \begin{bmatrix} 0 & 0 & -1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{bmatrix}.$$
The eigenspaces are: for $\lambda = -1$ the vector $\frac{1}{\sqrt{2}}(1,0,1)^T$, and for $\lambda = 1$ the vectors $(0,1,0)^T$ and $\frac{1}{\sqrt{2}}(1,0,-1)^T$. Hence
$$P = \begin{bmatrix} 1/\sqrt{2} & 0 & 1/\sqrt{2} \\ 0 & 1 & 0 \\ 1/\sqrt{2} & 0 & -1/\sqrt{2} \end{bmatrix}, \qquad P^TMP = \begin{bmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
