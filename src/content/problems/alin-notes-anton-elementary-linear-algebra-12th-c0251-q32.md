---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 32
question_label: "4.5 Exercise 1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q32.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the method of Example 3 to show that the following set of vectors forms a basis for $\mathbb{R}^2$.
$$\{(2, 1), (3, 0)\}$$

## Hint

As in Example 3, prove independence and spanning at once by showing that the determinant of the matrix with these columns is nonzero.

## Solution

Let $A = \begin{bmatrix} 2 & 3 \\ 1 & 0 \end{bmatrix}$. Then $\det(A) = 2\cdot 0 - 3\cdot 1 = -3 \neq 0$, so $A$ is invertible. Hence $A\mathbf{c} = \mathbf{0}$ has only the trivial solution, which means $(2,1)$ and $(3,0)$ are linearly independent, and $A\mathbf{c} = \mathbf{b}$ has a solution for every $\mathbf{b}$ in $\mathbb{R}^2$, which means they span $\mathbb{R}^2$. Both conditions of a basis hold.
