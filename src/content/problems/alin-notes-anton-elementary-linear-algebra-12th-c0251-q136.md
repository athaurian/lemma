---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 136
question_label: "4.8 Exercise 17"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q136.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 16–17, find a subset of the given vectors that forms a basis for the space spanned by those vectors, and then express each vector that is not in the basis as a linear combination of the basis vectors.
$$\mathbf{v}_1 = (1, -1, 5, 2), \quad \mathbf{v}_2 = (-2, 3, 1, 0), \quad \mathbf{v}_3 = (4, -5, 9, 4), \quad \mathbf{v}_4 = (0, 4, 2, -3), \quad \mathbf{v}_5 = (-7, 18, 2, -8)$$

## Hint

Reduce the matrix whose columns are the vectors. Pivot columns give the basis and the other columns record the dependency equations.

## Solution

The matrix with these vectors as columns reduces to
$$\begin{bmatrix} 1 & 0 & 2 & 0 & -1 \\ 0 & 1 & -1 & 0 & 3 \\ 0 & 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix},$$
so the pivot columns are $1$, $2$, and $4$ and a basis is $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_4\}$. The dependency equations are
$$\mathbf{v}_3 = 2\mathbf{v}_1 - \mathbf{v}_2, \qquad \mathbf{v}_5 = -\mathbf{v}_1 + 3\mathbf{v}_2 + 2\mathbf{v}_4.$$
