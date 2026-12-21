---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 125
question_label: "5.2 Exercise 19"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q125.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let

$$A = \begin{bmatrix} -1 & 7 & -1 \\ 0 & 1 & 0 \\ 0 & 15 & -2 \end{bmatrix} \quad \text{and} \quad P = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 5 \end{bmatrix}.$$

Confirm that $P$ diagonalizes $A$, and then compute $A^{11}$.

## Hint

Check $AP = PD$ column by column. Each column of $P$ should be an eigenvector, with the eigenvalue appearing on the diagonal of $D$.

## Solution

Compute $AP$ column by column:

$$A\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} = \begin{bmatrix} -2 \\ 0 \\ -2 \end{bmatrix} = -2\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \quad A\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} = \begin{bmatrix} -1 \\ 0 \\ 0 \end{bmatrix} = -1\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \quad A\begin{bmatrix} 1 \\ 1 \\ 5 \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \\ 5 \end{bmatrix} = 1\begin{bmatrix} 1 \\ 1 \\ 5 \end{bmatrix}.$$

Therefore $AP = PD$ with $D = \operatorname{diag}(-2, -1, 1)$, and since the columns of $P$ are linearly independent,

$$P^{-1}AP = D = \begin{bmatrix} -2 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

So $P$ diagonalizes $A$. Since $A = PDP^{-1}$,

$$A^{11} = PD^{11}P^{-1} = P\begin{bmatrix} (-2)^{11} & 0 & 0 \\ 0 & (-1)^{11} & 0 \\ 0 & 0 & 1^{11} \end{bmatrix}P^{-1} = P\begin{bmatrix} -2048 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{bmatrix}P^{-1}.$$

Using $P^{-1} = \begin{bmatrix} 0 & -5 & 1 \\ 1 & 4 & -1 \\ 0 & 1 & 0 \end{bmatrix}$ gives

$$A^{11} = \begin{bmatrix} -1 & 10237 & -2047 \\ 0 & 1 & 0 \\ 0 & 10245 & -2048 \end{bmatrix}.$$
