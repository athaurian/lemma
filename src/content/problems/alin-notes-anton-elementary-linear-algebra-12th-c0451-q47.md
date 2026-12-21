---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 47
question_label: "7.5 Exercise 47"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Prove that an $n \times n$ matrix with complex entries is unitary if and only if the columns of $A$ form an orthonormal set in $\mathbb{C}^{n}$.

## Hint

The $(j,k)$ entry of $A^{*}A$ is the complex inner product of column $k$ with column $j$.

## Solution

Let $\mathbf{c}_1, \ldots, \mathbf{c}_n$ be the columns of $A$. The $(j,k)$ entry of $A^{*}A$ is
$$(A^{*}A)_{jk} = \sum_{r=1}^{n}\overline{a_{rj}}\,a_{rk} = \mathbf{c}_j \cdot \mathbf{c}_k,$$
the complex inner product of $\mathbf{c}_j$ and $\mathbf{c}_k$. Hence $A^{*}A = I$ if and only if $\mathbf{c}_j \cdot \mathbf{c}_k = \delta_{jk}$ for all $j,k$, that is, if and only if the columns are orthonormal. Since $A$ is unitary exactly when $A^{*}A = I$ (equivalently $AA^{*} = I$), the equivalence follows.
