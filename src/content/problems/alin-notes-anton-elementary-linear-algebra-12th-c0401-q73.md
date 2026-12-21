---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 73
question_label: "7.1 Exercise 24"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q73.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

24. The sets $S = \{1, x\}$ and $S' = \{(1/\sqrt{2})(1 + x), (1/\sqrt{2})(1 - x)\}$ are orthonormal bases for $P_1$ with respect to the standard inner product. Find the transition matrix $P$ from $S$ to $S'$, and verify that the conclusion of Theorem 7.1.5 holds for $P$.

## Hint

The columns of $P$ are the $S'$-coordinate vectors of the vectors in $S$. Theorem 7.1.5 says that a transition matrix between orthonormal bases is orthogonal.

## Solution

Write $s_1' = \frac{1}{\sqrt{2}}(1+x)$ and $s_2' = \frac{1}{\sqrt{2}}(1-x)$. Then
$$1 = \frac{1}{\sqrt{2}}s_1' + \frac{1}{\sqrt{2}}s_2', \qquad x = \frac{1}{\sqrt{2}}s_1' - \frac{1}{\sqrt{2}}s_2',$$
so the transition matrix from $S$ to $S'$ is
$$P = \begin{bmatrix} 1/\sqrt{2} & 1/\sqrt{2} \\ 1/\sqrt{2} & -1/\sqrt{2} \end{bmatrix}.$$
Finally,
$$P^TP = \begin{bmatrix} 1/2+1/2 & 1/2-1/2 \\ 1/2-1/2 & 1/2+1/2 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I,$$
so $P$ is orthogonal, which is the conclusion of Theorem 7.1.5. In this case $P = P^T = P^{-1}$.
