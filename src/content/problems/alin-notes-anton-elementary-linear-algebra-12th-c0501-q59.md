---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q59.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

Find the image of the triangle with vertices $(0, 0), (1, 1), (2, 0)$ under multiplication by

$$A = \begin{bmatrix} 2 & -1 \\ 0 & 0 \end{bmatrix}.$$

Does your answer violate part (e) of Theorem 8.6.1? Explain.

## Hint

Apply $A$ to each vertex. Part (e) of Theorem 8.6.1 is stated only for invertible matrices.

## Solution

$$A\begin{bmatrix} 0 \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}, \quad A\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad A\begin{bmatrix} 2 \\ 0 \end{bmatrix} = \begin{bmatrix} 4 \\ 0 \end{bmatrix}.$$

The three noncollinear vertices map onto the segment of the $x$-axis from $(0,0)$ to $(4,0)$.

This does not violate Theorem 8.6.1(e), because $A$ is not invertible: $\det(A) = 0$. The theorem's statement about images of points lying on a line applies only to multiplication by an invertible matrix.
