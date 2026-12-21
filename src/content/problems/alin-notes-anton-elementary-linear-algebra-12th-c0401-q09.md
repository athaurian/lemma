---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 9
question_label: "6.5 Exercise 9"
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
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

9. Let $M$ be the matrix in Equation (11). Using Exercise 8, show that a sufficient condition for the matrix $M^TM$ to be invertible is that $n > m$ and that at least $m + 1$ of the numbers $x_1, x_2, \ldots, x_n$ are distinct.

## Hint

$M^TM$ is square of size $(m+1)\times(m+1)$. Show that its null space is trivial by multiplying a null vector on the left by that vector's transpose.

## Solution

The matrix $M^TM$ is $(m+1)\times(m+1)$, so it is invertible if and only if $M^TM\mathbf{v} = \mathbf{0}$ implies $\mathbf{v} = \mathbf{0}$.

Suppose $M^TM\mathbf{v} = \mathbf{0}$. Multiplying on the left by $\mathbf{v}^T$ gives
$$\mathbf{v}^TM^TM\mathbf{v} = (M\mathbf{v})^T(M\mathbf{v}) = \|M\mathbf{v}\|^2 = 0,$$
so $M\mathbf{v} = \mathbf{0}$. By Exercise 8, the columns of $M$ are linearly independent under the stated hypotheses, so $\mathbf{v} = \mathbf{0}$.

Thus $M^TM$ has trivial null space and is invertible, so the condition is sufficient.
