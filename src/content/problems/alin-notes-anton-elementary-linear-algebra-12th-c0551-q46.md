---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 46
question_label: "14"
points: null
language: "en"
topics:
  - "matrix-algebra"
  - "vector-spaces"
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

Prove: If $A$ has rank $1$, then there exists a scalar $k$ such that $A^2 = kA$.

## Hint

A rank-one matrix can be written as an outer product $A = \mathbf{u}\mathbf{v}^T$. Then use associativity to compute $A^2$.

## Solution

If $\operatorname{rank}(A) = 1$, then every column of $A$ is a multiple of one nonzero column vector $\mathbf{u}$, so the $j$-th column is $v_j\mathbf{u}$ for some scalars $v_j$. Writing $\mathbf{v} = (v_1, \ldots, v_n)^T$ gives the outer-product factorization
$$
A = \mathbf{u}\mathbf{v}^T
$$
with $\mathbf{u} \neq \mathbf{0}$ and $\mathbf{v} \neq \mathbf{0}$. Then
$$
A^2 = (\mathbf{u}\mathbf{v}^T)(\mathbf{u}\mathbf{v}^T) = \mathbf{u}(\mathbf{v}^T\mathbf{u})\mathbf{v}^T = (\mathbf{v}^T\mathbf{u})\,\mathbf{u}\mathbf{v}^T = kA,
$$
where $k = \mathbf{v}^T\mathbf{u}$ is a scalar. (Note that $k = \operatorname{tr}(A)$, since $\operatorname{tr}(\mathbf{u}\mathbf{v}^T) = \mathbf{v}^T\mathbf{u}$.)
