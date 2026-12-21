---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 3
question_label: "4.4 Exercise 6"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q03.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Determine all values of $k$ for which the following matrices are linearly independent in $M_{22}$.
$$\begin{bmatrix} 1 & 0 \\ 1 & k \end{bmatrix}, \quad \begin{bmatrix} -1 & 0 \\ k & 1 \end{bmatrix}, \quad \begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix}$$

## Hint

Flatten the matrices into vectors of $\mathbb{R}^4$ and require the resulting $3 \times 4$ matrix to have rank $3$.

## Solution

Flattening the matrices gives the vectors $(1, 0, 1, k)$, $(-1, 0, k, 1)$, and $(2, 0, 1, 3)$. The three vectors are linearly independent exactly when the $3 \times 4$ matrix
$$A = \begin{bmatrix} 1 & 0 & 1 & k \\ -1 & 0 & k & 1 \\ 2 & 0 & 1 & 3 \end{bmatrix}$$
has rank $3$. Every $3 \times 3$ minor lies in the span of columns $1$, $3$, $4$, and
$$\det\begin{bmatrix} 1 & 1 & k \\ -1 & k & 1 \\ 2 & 1 & 3 \end{bmatrix} = -2(k - 2)(k + 1).$$
Thus the matrices are linearly independent for every $k$ except $k = 2$ and $k = -1$. For $k = 2$ and for $k = -1$ the rank drops to $2$, so the matrices are then linearly dependent.
