---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q106.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6 an elementary matrix $E$ and a matrix $A$ are given. Identify the row operation corresponding to $E$ and verify that the product $EA$ results from applying the row operation to $A$.

5. (a) $E=\begin{bmatrix}0&1\\1&0\end{bmatrix}$, $A=\begin{bmatrix}-1&-2&5&-1\\3&-6&-6&-6\end{bmatrix}$

(b) $E=\begin{bmatrix}1&0&0\\0&1&0\\0&-3&1\end{bmatrix}$, $A=\begin{bmatrix}2&-1&0&-4&-4\\1&-3&-1&5&3\\2&0&1&3&-1\end{bmatrix}$

(c) $E=\begin{bmatrix}1&0&4\\0&1&0\\0&0&1\end{bmatrix}$, $A=\begin{bmatrix}1&4\\2&5\\3&6\end{bmatrix}$

## Hint

$E$ is $I$ after one row operation, and $EA$ performs that same operation on $A$.

## Solution

(a) Interchange rows 1 and 2: $EA=\begin{bmatrix}3&-6&-6&-6\\-1&-2&5&-1\end{bmatrix}$.

(b) Add $-3$ times row 2 to row 3: $EA=\begin{bmatrix}2&-1&0&-4&-4\\1&-3&-1&5&3\\-1&9&4&-12&-10\end{bmatrix}$.

(c) Add $4$ times row 3 to row 1: $EA=\begin{bmatrix}13&28\\2&5\\3&6\end{bmatrix}$.
