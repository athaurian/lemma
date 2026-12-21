---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 119
question_label: "4.7 Exercise T2"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q119.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 277 / book p. 263)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Given that the matrix for a linear transformation $T: \mathbb{R}^4 \to \mathbb{R}^4$ relative to the standard basis $B = \{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3, \mathbf{e}_4\}$ for $\mathbb{R}^4$ is
$$A = \begin{bmatrix} 1 & 2 & 0 & -1 \\ 3 & 0 & -1 & 3 \\ 2 & 5 & 3 & 1 \\ 1 & 2 & 1 & 3 \end{bmatrix},$$
find the matrix for $T$ relative to the basis
$$B' = \{\mathbf{e}_1, \mathbf{e}_1 + \mathbf{e}_2, \mathbf{e}_1 + \mathbf{e}_2 + \mathbf{e}_3, \mathbf{e}_1 + \mathbf{e}_2 + \mathbf{e}_3 + \mathbf{e}_4\}.$$

## Hint

If $Q = P_{B' \to B}$ has the vectors of $B'$ as columns, the new matrix is $Q^{-1}AQ$.

## Solution

The transition matrix from $B'$ to the standard basis is
$$Q = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 1 & 1 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \qquad Q^{-1} = \begin{bmatrix} 1 & -1 & 0 & 0 \\ 0 & 1 & -1 & 0 \\ 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
The matrix of $T$ relative to $B'$ is
$$Q^{-1}AQ = \begin{bmatrix} -2 & 0 & 1 & -3 \\ 1 & -4 & -8 & -6 \\ 1 & 4 & 6 & 4 \\ 1 & 3 & 4 & 7 \end{bmatrix}.$$
