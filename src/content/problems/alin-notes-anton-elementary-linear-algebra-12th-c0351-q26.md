---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 26
question_label: "Chapter 5 Supplementary Exercise 3"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q26.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 353 / book p. 339)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Show that if $D$ is a diagonal matrix with nonnegative entries on the main diagonal, then there is a matrix $S$ such that $S^2 = D$.

b. Show that if $A$ is a diagonalizable matrix with nonnegative eigenvalues, then there is a matrix $S$ such that $S^2 = A$.

c. Find a matrix $S$ such that $S^2 = A$, given that

$$A = \begin{bmatrix} 1 & 3 & 1 \\ 0 & 4 & 5 \\ 0 & 0 & 9 \end{bmatrix}$$

## Hint

Take the entrywise square root of a diagonal matrix, and conjugate it by the diagonalizing matrix. For (c) use that $A$ is diagonalizable.

## Solution

a. If $D = \operatorname{diag}(d_1, \ldots, d_n)$ with $d_i \ge 0$, let $S = \operatorname{diag}(\sqrt{d_1}, \ldots, \sqrt{d_n})$. Then $S^2 = D$.

b. Write $A = PDP^{-1}$ with $D$ diagonal. By (a) choose a diagonal $S_D$ with $S_D^2 = D$, and set $S = PS_DP^{-1}$. Then

$$S^2 = PS_D^2P^{-1} = PDP^{-1} = A.$$

c. $A$ is upper triangular with distinct diagonal entries $1, 4, 9$, hence it is diagonalizable with eigenvalues $1, 4, 9$. Computing $A = PDP^{-1}$ and forming $S = PD^{1/2}P^{-1}$ gives

$$S = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 3 \end{bmatrix}$$

and indeed

$$S^2 = \begin{bmatrix} 1 & 3 & 1 \\ 0 & 4 & 5 \\ 0 & 0 & 9 \end{bmatrix} = A.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q26.py` checks $S^2 = A$ and the diagonal cases.
