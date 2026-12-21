---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 79
question_label: "7.1 Exercise 30"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

30. Prove the equivalence of statements (a) and (c) that are given in Theorem 7.1.1.

## Hint

In Theorem 7.1.1, (a) says that $A$ is orthogonal and (c) says that the column vectors of $A$ form an orthonormal set. The $(i,j)$ entry of $A^TA$ is the inner product of the $i$th and $j$th columns.

## Solution

Theorem 7.1.1 states, for an $n \times n$ matrix $A$, that (a) $A$ is orthogonal and (c) the column vectors of $A$ form an orthonormal set in $\mathbb{R}^n$ with the Euclidean inner product.

Let $\mathbf{c}_1, \ldots, \mathbf{c}_n$ be the columns of $A$. The $(i,j)$ entry of $A^TA$ is the dot product $\mathbf{c}_i \cdot \mathbf{c}_j$. Therefore
$$A^TA = I \iff \mathbf{c}_i \cdot \mathbf{c}_j = 1 \text{ when } i = j \text{ and } \mathbf{c}_i \cdot \mathbf{c}_j = 0 \text{ when } i \neq j,$$
which says exactly that the columns are pairwise orthogonal unit vectors, that is, they form an orthonormal set.

Since $A$ is square, $A$ is orthogonal exactly when $A^TA = I$, so (a) holds exactly when (c) holds.
