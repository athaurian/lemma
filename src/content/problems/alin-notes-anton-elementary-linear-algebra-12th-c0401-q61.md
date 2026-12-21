---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 61
question_label: "7.1 Exercise 12"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

12. Under what conditions will a diagonal matrix be orthogonal?

## Hint

For $D = \operatorname{diag}(d_1, \ldots, d_n)$ the product $D^TD$ is again diagonal. Its entries are the squares of the diagonal entries of $D$.

## Solution

Let $D = \operatorname{diag}(d_1, \ldots, d_n)$. Then
$$D^TD = \operatorname{diag}(d_1^2, \ldots, d_n^2),$$
so $D$ is orthogonal exactly when $d_i^2 = 1$ for every $i$. Hence a diagonal matrix is orthogonal if and only if each diagonal entry is $1$ or $-1$.
