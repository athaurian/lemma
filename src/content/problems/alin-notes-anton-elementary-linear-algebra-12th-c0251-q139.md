---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 139
question_label: "4.8 Exercise 20"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q139.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Construct a matrix whose null space consists of all linear combinations of the vectors
$$\mathbf{v}_1 = \begin{bmatrix} 1 \\ -1 \\ 3 \\ 2 \end{bmatrix} \quad \text{and} \quad \mathbf{v}_2 = \begin{bmatrix} 2 \\ 0 \\ -2 \\ 4 \end{bmatrix}.$$

## Hint

The rows of the matrix must be orthogonal to $\mathbf{v}_1$ and $\mathbf{v}_2$. Find a basis of the orthogonal complement of $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2\}$.

## Solution

We need a matrix $A$ whose rows are orthogonal to both $\mathbf{v}_1$ and $\mathbf{v}_2$, with exactly two independent rows. Solving
$$x_1 - x_2 + 3x_3 + 2x_4 = 0, \qquad 2x_1 - 2x_3 + 4x_4 = 0$$
gives a basis $\{(1, 4, 1, 0), (-2, 0, 0, 1)\}$ for the orthogonal complement. So one possible matrix is
$$A = \begin{bmatrix} 1 & 4 & 1 & 0 \\ -2 & 0 & 0 & 1 \end{bmatrix}.$$
Its two rows are linearly independent, so its null space is exactly the orthogonal complement of their span, namely $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2\}$.
