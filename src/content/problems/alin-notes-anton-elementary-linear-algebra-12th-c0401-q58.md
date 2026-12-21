---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 58
question_label: "7.1 Exercise 9"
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

9. Are the standard matrices for the reflections in Tables 1 and 2 of Section 1.8 orthogonal?

## Hint

A reflection is its own inverse and preserves lengths. Show that its matrix $R$ satisfies $R^T = R$ and $R^2 = I$.

## Solution

Yes. Each reflection matrix $R$ in Tables 1 and 2 is symmetric, so $R^T = R$, and reflecting twice returns the original vector, so $R^2 = I$. Therefore
$$R^TR = R^2 = I,$$
which means $R$ is orthogonal.

For example, the reflection about the $x$-axis in $\mathbb{R}^2$ has matrix $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$, which is orthogonal. The same calculation applies to every reflection matrix in the two tables.
