---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q196"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q196.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

33. Verify Theorem 1.7.1(b) for the matrix product $AB$ and Theorem 1.7.1(d) for the matrix $A$, where

$$A=\begin{bmatrix}-1&2&5\\0&1&3\\0&0&-4\end{bmatrix},\qquad B=\begin{bmatrix}2&-8&0\\0&2&1\\0&0&3\end{bmatrix}$$

## Hint

Theorem 1.7.1(b) says the product of upper triangular matrices is upper triangular, and 1.7.1(d) says the inverse of an invertible upper triangular matrix is upper triangular. Compute both and check the zero pattern.

## Solution

Both $A$ and $B$ are upper triangular. Their product is

$$AB=\begin{bmatrix}-1&2&5\\0&1&3\\0&0&-4\end{bmatrix}\begin{bmatrix}2&-8&0\\0&2&1\\0&0&3\end{bmatrix}=\begin{bmatrix}-2&12&17\\0&2&10\\0&0&-12\end{bmatrix}$$

which is again upper triangular, as Theorem 1.7.1(b) predicts. For example, the $(1,3)$ entry is $(-1)(0)+2(1)+5(3)=17$.

Since the diagonal entries of $A$ are $-1$, $1$ and $-4$, all nonzero, $A$ is invertible. Solving $AX=I$ (or inverting entry by entry from the bottom row up) gives

$$A^{-1}=\begin{bmatrix}-1&2&1/4\\0&1&3/4\\0&0&-1/4\end{bmatrix}$$

which is also upper triangular, as Theorem 1.7.1(d) predicts.
