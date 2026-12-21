---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 45
question_label: "13"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 558 / book p. 544)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $P$ is the standard matrix for the orthogonal projection of $\mathbb{R}^n$ onto a subspace $W$, what can you say about the singular values of $P$?

## Hint

An orthogonal projection matrix is symmetric and idempotent: $P^T = P$ and $P^2 = P$. Compute $P^T P$ and use it to find the eigenvalues.

## Solution

For an orthogonal projection onto $W$, the matrix $P$ satisfies $P^T = P$ and $P^2 = P$. Then
$$
P^T P = P^2 = P.
$$
The eigenvalues of $P$ are therefore $0$ and $1$: every vector in $W$ is fixed ($P\mathbf{w} = \mathbf{w}$), and every vector in $W^{\perp}$ is mapped to $\mathbf{0}$. Since $P$ is symmetric with nonnegative eigenvalues, its singular values equal its eigenvalues, so every singular value of $P$ is either $0$ or $1$: exactly $\dim W$ singular values equal $1$ and the remaining $n - \dim W$ equal $0$.
