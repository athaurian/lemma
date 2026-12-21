---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 20
question_label: "9.4 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "false"
  - "true"
  - "false"
  - "false"
  - "true"
  - "false"
  - "true"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 554 / book p. 540)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 599 / book p. A41, Answers to Exercises)"
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(g) determine whether the statement is true or false, and justify your answer.

a. If $A$ is an $m \times n$ matrix, then $A^T A$ is an $m \times m$ matrix.

b. If $A$ is an $m \times n$ matrix, then $A^T A$ is a symmetric matrix.

c. If $A$ is an $m \times n$ matrix, then the eigenvalues of $A^T A$ are positive real numbers.

d. If $A$ is an $n \times n$ matrix, then $A$ is orthogonally diagonalizable.

e. If $A$ is an $m \times n$ matrix, then $A^T A$ is orthogonally diagonalizable.

f. The eigenvalues of $A^T A$ are the singular values of $A$.

g. Every $m \times n$ matrix has a singular value decomposition.

## Hint

Recall the shape of $A^T A$ (it is $n \times n$), that it is always symmetric with nonnegative eigenvalues, and that orthogonal diagonalizability is special to symmetric matrices.

## Solution

**a. False.** $A^T$ is $n \times m$ and $A$ is $m \times n$, so $A^T A$ is $n \times n$, not $m \times m$.

**b. True.** $(A^T A)^T = A^T (A^T)^T = A^T A$.

**c. False.** The eigenvalues of $A^T A$ are nonnegative, and zero is possible: for $A = 0$, $A^T A = 0$ has eigenvalue $0$.

**d. False.** A matrix is orthogonally diagonalizable only if it is symmetric, and a general $n \times n$ matrix need not be symmetric. For example, $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ is not.

**e. True.** $A^T A$ is symmetric, and every symmetric matrix is orthogonally diagonalizable.

**f. False.** The singular values of $A$ are the square roots of the eigenvalues of $A^T A$, not the eigenvalues themselves.

**g. True.** Theorem 9.4.4 guarantees that every $m \times n$ matrix has a singular value decomposition.

## Rubric Notes

Official answers (Answers to Exercises, p. A41): a. False b. True c. False d. False e. True f. False g. True
