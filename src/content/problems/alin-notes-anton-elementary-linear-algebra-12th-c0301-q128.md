---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 128
question_label: "5.2 Exercise 22"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q128.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the matrices

$$A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix} \quad \text{and} \quad B = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

are similar.

## Hint

Find an invertible matrix $P$ whose columns are eigenvectors of $A$, ordered to match the diagonal entries $3$, $0$, $0$ of $B$.

## Solution

Every row of $A$ sums to $3$, so

$$A\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 3 \\ 3 \\ 3 \end{bmatrix} = 3\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}.$$

Any vector whose coordinates sum to zero lies in the null space of $A$, so for example

$$A\begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}, \qquad A\begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$

Let

$$P = \begin{bmatrix} 1 & 1 & 1 \\ 1 & -1 & 0 \\ 1 & 0 & -1 \end{bmatrix}.$$

Its columns are linearly independent ($\det(P) = 3$), so $P$ is invertible. From the three eigenvector equations,

$$AP = P\begin{bmatrix} 3 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix} = PB.$$

Multiplying on the left by $P^{-1}$ gives $P^{-1}AP = B$, so $A$ and $B$ are similar.
