---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 107
question_label: "7.2 Exercise 26"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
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

Prove: If $\{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_n\}$ is an orthonormal basis for $\mathbb{R}^n$, and if $A$ can be expressed as
$$A = c_1\mathbf{u}_1\mathbf{u}_1^T + c_2\mathbf{u}_2\mathbf{u}_2^T + \cdots + c_n\mathbf{u}_n\mathbf{u}_n^T$$
then $A$ is symmetric and has eigenvalues $c_1, c_2, \ldots, c_n$.

## Hint

Each matrix $\mathbf{u}_i\mathbf{u}_i^T$ is symmetric, and the orthonormality relations $\mathbf{u}_i^T\mathbf{u}_j = 0$ for $i \neq j$ and $\mathbf{u}_i^T\mathbf{u}_i = 1$ simplify $A\mathbf{u}_j$.

## Solution

Each term $\mathbf{u}_i\mathbf{u}_i^T$ is symmetric because $(\mathbf{u}_i\mathbf{u}_i^T)^T = \mathbf{u}_i\mathbf{u}_i^T$. A sum of symmetric matrices is symmetric, so $A^T = A$.

Now apply $A$ to a basis vector $\mathbf{u}_j$:
$$A\mathbf{u}_j = \sum_{i=1}^{n} c_i\mathbf{u}_i\mathbf{u}_i^T\mathbf{u}_j = \sum_{i=1}^{n} c_i\mathbf{u}_i(\mathbf{u}_i \cdot \mathbf{u}_j).$$
Since $\mathbf{u}_i \cdot \mathbf{u}_j = 0$ for $i \neq j$ and $\mathbf{u}_j \cdot \mathbf{u}_j = 1$, only the term $i = j$ survives:
$$A\mathbf{u}_j = c_j\mathbf{u}_j.$$
Because $\mathbf{u}_j \neq \mathbf{0}$, this says that $c_j$ is an eigenvalue of $A$ with eigenvector $\mathbf{u}_j$, for each $j = 1, \ldots, n$.
