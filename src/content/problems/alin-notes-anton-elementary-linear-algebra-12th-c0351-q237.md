---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q237"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 237
question_label: "6.4 Exercise 29"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be an $m \times n$ matrix with linearly independent row vectors. Find a standard matrix for the orthogonal projection of $R^n$ onto the row space of $A$.

## Hint

The row space of $A$ is the column space of $A^T$, and $AA^T$ is invertible when the rows of $A$ are independent.

## Solution

The row space of $A$ is $\operatorname{col}(A^T)$, so by Formula (11) of Section 6.4 the projection matrix is

$$P = A^T\left((A^T)^TA^T\right)^{-1}(A^T)^T = A^T(AA^T)^{-1}A.$$

Here $AA^T$ is an $m \times m$ matrix, invertible exactly because the rows of $A$ are linearly independent (Theorem 6.4.3 applied to $A^T$). One checks that $P^2 = P$, $P^T = P$, and $P$ fixes exactly the row space.
