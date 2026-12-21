---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 111
question_label: "4.7 Exercise 16"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q111.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The matrix
$$P = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 3 & 2 \\ 0 & 1 & 1 \end{bmatrix}$$
is the transition matrix from what basis $B$ to the basis $\{(1, 1, 1), (1, 1, 0), (1, 0, 0)\}$ for $\mathbb{R}^3$?

## Hint

The columns of $P_{B \to B'}$ are the coordinate vectors of the basis vectors of $B$ relative to $B'$, so $\mathbf{b}_i = \sum_j P_{ji}\mathbf{c}_j$.

## Solution

Let $B' = \{\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3\} = \{(1, 1, 1), (1, 1, 0), (1, 0, 0)\}$. Since $P = P_{B \to B'}$, the $i$-th column of $P$ is $[\mathbf{b}_i]_{B'}$, so
$$\mathbf{b}_1 = 1\mathbf{c}_1 = (1, 1, 1),$$
$$\mathbf{b}_2 = 3\mathbf{c}_2 + 1\mathbf{c}_3 = 3(1, 1, 0) + (1, 0, 0) = (4, 3, 0),$$
$$\mathbf{b}_3 = 2\mathbf{c}_2 + 1\mathbf{c}_3 = 2(1, 1, 0) + (1, 0, 0) = (3, 2, 0).$$
Hence
$$B = \{(1, 1, 1), (4, 3, 0), (3, 2, 0)\}.$$
