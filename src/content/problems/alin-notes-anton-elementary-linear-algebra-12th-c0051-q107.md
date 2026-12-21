---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q107.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6 an elementary matrix $E$ and a matrix $A$ are given. Identify the row operation corresponding to $E$ and verify that the product $EA$ results from applying the row operation to $A$.

6. (a) $E=\begin{bmatrix}-6&0\\0&1\end{bmatrix}$, $A=\begin{bmatrix}-1&-2&5&-1\\3&-6&-6&-6\end{bmatrix}$

(b) $E=\begin{bmatrix}1&0&0\\-4&1&0\\0&0&1\end{bmatrix}$, $A=\begin{bmatrix}2&-1&0&-4&-4\\1&-3&-1&5&3\\2&0&1&3&-1\end{bmatrix}$

## Hint

Read the operation off the row of $E$ that differs from the identity.

## Solution

(a) Multiply row 1 by $-6$: $EA=\begin{bmatrix}6&12&-30&6\\3&-6&-6&-6\end{bmatrix}$.

(b) Add $-4$ times row 1 to row 2: $EA=\begin{bmatrix}2&-1&0&-4&-4\\-7&1&-1&21&19\\2&0&1&3&-1\end{bmatrix}$.
