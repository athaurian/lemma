---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 16
question_label: "9.4 Exercise 16"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 554 / book p. 540)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : \mathbb{R}^n \to \mathbb{R}^m$ be a linear transformation whose standard matrix $A$ has the singular value decomposition $A = U\Sigma V^T$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_n\}$ and $B' = \{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_m\}$ be the column vectors of $V$ and $U$, respectively. Prove that $\Sigma = [T]_{B',B}$.

## Hint

The $j$-th column of $[T]_{B',B}$ is the coordinate vector $[T(\mathbf{v}_j)]_{B'}$. Use $T(\mathbf{v}_j) = A\mathbf{v}_j$ and $A = U\Sigma V^T$.

## Solution

Since $B$ and $B'$ are orthonormal bases, the $j$-th column of $[T]_{B',B}$ is the coordinate vector of $T(\mathbf{v}_j)$ relative to $B'$, and its entries are the inner products of $T(\mathbf{v}_j)$ with the vectors $\mathbf{u}_1, \ldots, \mathbf{u}_m$.

First compute $T(\mathbf{v}_j)$:
$$
T(\mathbf{v}_j) = A\mathbf{v}_j = U\Sigma V^T\mathbf{v}_j = U\Sigma \mathbf{e}_j = U(\sigma_j \mathbf{e}_j) = \sigma_j \mathbf{u}_j,
$$
where $\sigma_j$ is the $j$-th diagonal entry of $\Sigma$ (and $\sigma_j = 0$ when $j > \min(m,n)$). Since $B'$ is orthonormal,
$$
[T(\mathbf{v}_j)]_{B'} = \sigma_j [\mathbf{u}_j]_{B'} = \sigma_j \mathbf{e}_j.
$$
Thus the $j$-th column of $[T]_{B',B}$ is $\sigma_j \mathbf{e}_j$ for each $j$, which is exactly the $j$-th column of the $m \times n$ matrix $\Sigma$. Hence $\Sigma = [T]_{B',B}$.
