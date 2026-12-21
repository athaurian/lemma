---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 53
question_label: "Supplementary Exercise 4"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q53.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the characteristic polynomial and the dimensions of the eigenspaces of the symmetric matrix
$$\begin{bmatrix} 3 & 2 & 2 \\ 2 & 3 & 2 \\ 2 & 2 & 3 \end{bmatrix}.$$

## Hint

Write the matrix as $I + 2J$, where $J$ is the matrix all of whose entries are $1$, and use that $J$ has eigenvalues $3, 0, 0$.

## Solution

The matrix is $A = I + 2J$ with $J$ the $3 \times 3$ all-ones matrix. Since $J$ has eigenvalues $3$ (eigenvector $(1,1,1)$) and $0$ (multiplicity $2$, eigenspace $x_1+x_2+x_3 = 0$), the eigenvalues of $A$ are
$$1 + 2\cdot 3 = 7, \qquad 1 + 2\cdot 0 = 1 \text{ (twice)}.$$
Hence the characteristic polynomial is
$$p(\lambda) = \det(\lambda I - A) = (\lambda - 7)(\lambda - 1)^{2},$$
and the eigenspaces have dimensions $\dim(E_7) = 1$ and $\dim(E_1) = 2$.
