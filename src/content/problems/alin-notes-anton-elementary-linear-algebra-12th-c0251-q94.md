---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 94
question_label: "4.6 Exercise T1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q94.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Devise three different procedures for using your technology utility to determine the dimension of the subspace spanned by a set of vectors in $\mathbb{R}^n$, and then use each of those procedures to determine the dimension of the subspace of $\mathbb{R}^5$ spanned by the vectors
$$\mathbf{v}_1 = (2, 2, -1, 0, 1), \quad \mathbf{v}_2 = (-1, -1, 2, -3, 1),$$
$$\mathbf{v}_3 = (1, 1, -2, 0, -1), \quad \mathbf{v}_4 = (0, 0, 1, 1, 1).$$

## Hint

The dimension is the rank of the matrix with these vectors as rows (or columns), the number of pivot columns, and the number of vectors minus the number of parameters in the general solution of $A\mathbf{x} = \mathbf{0}$.

## Solution

Three procedures:

1. Form the matrix with the vectors as rows, row-reduce it, and count the nonzero rows.
2. Form the matrix with the vectors as columns, row-reduce it, and count the pivot columns.
3. Form the matrix with the vectors as rows, find the general solution of $A\mathbf{x} = \mathbf{0}$, and compute the dimension as the number of columns minus the number of parameters.

Applying any of them to
$$A = \begin{bmatrix} 2 & 2 & -1 & 0 & 1 \\ -1 & -1 & 2 & -3 & 1 \\ 1 & 1 & -2 & 0 & -1 \\ 0 & 0 & 1 & 1 & 1 \end{bmatrix}$$
gives rank $3$ (the reduced row echelon form has three nonzero rows, three pivot columns, and the homogeneous system has two parameters, so $5 - 2 = 3$). Hence the dimension is $3$. A basis is $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$, since $\mathbf{v}_4 = \frac{1}{3}\mathbf{v}_1 - \frac{1}{3}\mathbf{v}_2 - \mathbf{v}_3$.
