---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 30
question_label: "4.4 Exercise T1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q30.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 252 / book p. 238)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Devise three different methods for using your technology utility to determine whether a set of vectors in $\mathbb{R}^n$ is linearly independent, and then use each of those methods to determine whether the following vectors are linearly independent.
$$\mathbf{v}_1 = (4, -5, 2, 6), \quad \mathbf{v}_2 = (2, -2, 1, 3), \quad \mathbf{v}_3 = (6, -3, 3, 9), \quad \mathbf{v}_4 = (4, -1, 5, 6)$$

## Hint

For vectors in $\mathbb{R}^n$ the three standard tests are the rank of the matrix with these columns, the determinant when the matrix is square, and the solution set of $A\mathbf{x} = \mathbf{0}$.

## Solution

Three methods are:

1. Form the matrix $A$ with the vectors as columns and compute its rank: the vectors are independent exactly when $\operatorname{rank}(A)$ equals the number of vectors.
2. When the vectors are $n$ vectors in $\mathbb{R}^n$, compute $\det(A)$: they are independent exactly when $\det(A) \neq 0$.
3. Solve $A\mathbf{x} = \mathbf{0}$: the vectors are independent exactly when the only solution is the trivial one.

For the given vectors,
$$A = \begin{bmatrix} 4 & 2 & 6 & 4 \\ -5 & -2 & -3 & -1 \\ 2 & 1 & 3 & 5 \\ 6 & 3 & 9 & 6 \end{bmatrix}.$$
Row reduction gives rank $3$, $\det(A) = 0$, and the system $A\mathbf{x} = \mathbf{0}$ has a free variable, with general solution $\mathbf{x} = t(3, -9, 1, 0)$ (verify). All three methods agree: the vectors are **linearly dependent**.
