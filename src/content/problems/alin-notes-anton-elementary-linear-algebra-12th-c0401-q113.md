---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 113
question_label: "7.2 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "true"
  - "true"
  - "false"
  - "true"
  - "true"
  - "true"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(g) determine whether the statement is true or false, and justify your answer.

a. If $A$ is a square matrix, then $AA^T$ and $A^TA$ are orthogonally diagonalizable.

b. If $\mathbf{v}_1$ and $\mathbf{v}_2$ are eigenvectors from distinct eigenspaces of a symmetric matrix with real entries, then
$$\|\mathbf{v}_1 + \mathbf{v}_2\|^2 = \|\mathbf{v}_1\|^2 + \|\mathbf{v}_2\|^2.$$

c. Every orthogonal matrix is orthogonally diagonalizable.

d. If $A$ is both invertible and orthogonally diagonalizable, then $A^{-1}$ is orthogonally diagonalizable.

e. Every eigenvalue of an orthogonal matrix has absolute value $1$.

f. If $A$ is an $n \times n$ orthogonally diagonalizable matrix, then there exists an orthonormal basis for $\mathbb{R}^n$ consisting of eigenvectors of $A$.

g. If $A$ is orthogonally diagonalizable, then $A$ has real eigenvalues.

## Hint

Recall that a real matrix is orthogonally diagonalizable exactly when it is symmetric. For each false statement, produce a counterexample.

## Solution

**a. True.** Both matrices are symmetric:
$$(AA^T)^T = (A^T)^T A^T = AA^T, \qquad (A^TA)^T = A^T(A^T)^T = A^TA.$$
Every real symmetric matrix is orthogonally diagonalizable (Theorem 7.2.1).

**b. True.** By Theorem 7.2.2(b), eigenvectors of a symmetric matrix from distinct eigenspaces are orthogonal, so $\mathbf{v}_1 \cdot \mathbf{v}_2 = 0$. Hence
$$\|\mathbf{v}_1 + \mathbf{v}_2\|^2 = \|\mathbf{v}_1\|^2 + 2\mathbf{v}_1 \cdot \mathbf{v}_2 + \|\mathbf{v}_2\|^2 = \|\mathbf{v}_1\|^2 + \|\mathbf{v}_2\|^2.$$

**c. False.** An orthogonal matrix is orthogonally diagonalizable only if it is symmetric. The rotation matrix
$$R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$
is orthogonal but not symmetric, and its eigenvalues are $\pm i$, so it cannot be orthogonally diagonalized over the real numbers.

**d. True.** If $A = PDP^T$ with $P$ orthogonal and $D$ diagonal, then $A$ invertible means $D$ is invertible, and
$$A^{-1} = (PDP^T)^{-1} = PD^{-1}P^T,$$
which is an orthogonal diagonalization of $A^{-1}$.

**e. True.** If $A$ is orthogonal and $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$, then
$$\|\mathbf{x}\| = \|A\mathbf{x}\| = \|\lambda\mathbf{x}\| = |\lambda|\,\|\mathbf{x}\|,$$
so $|\lambda| = 1$.

**f. True.** Orthogonal diagonalizability means $A = PDP^T$ with $P$ orthogonal and $D$ diagonal. The columns of $P$ form an orthonormal basis of $\mathbb{R}^n$ and each column is an eigenvector of $A$.

**g. True.** If $P^TAP = D$ with $P$ orthogonal and $D$ diagonal, then $D$ has real entries because $A$ and $P$ are real. The eigenvalues of $A$ are the diagonal entries of $D$, hence they are real.
