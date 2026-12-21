---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 33
question_label: "4.5 Exercise 2"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q33.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the method of Example 3 to show that the following set of vectors forms a basis for $\mathbb{R}^3$.
$$\{(3, 1, -4), (2, 5, 6), (1, 4, 8)\}$$

## Hint

Form the matrix with the vectors as columns and compute its determinant.

## Solution

Let
$$A = \begin{bmatrix} 3 & 2 & 1 \\ 1 & 5 & 4 \\ -4 & 6 & 8 \end{bmatrix}.$$
Expanding the determinant gives
$$\det(A) = 3(40 - 24) - 2(8 + 16) + 1(6 + 20) = 48 - 48 + 26 = 26 \neq 0.$$
Since $A$ is invertible, $A\mathbf{c} = \mathbf{0}$ has only the trivial solution (the vectors are linearly independent) and $A\mathbf{c} = \mathbf{b}$ is solvable for every $\mathbf{b}$ (they span $\mathbb{R}^3$). Therefore the set is a basis for $\mathbb{R}^3$.
