---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q112.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, use the inversion algorithm to find the inverse of the matrix (if the inverse exists).

11. (a) $\begin{bmatrix}1&2&3\\2&5&3\\1&0&8\end{bmatrix}$
(b) $\begin{bmatrix}-1&3&-4\\2&4&1\\-4&2&-9\end{bmatrix}$

## Hint

Adjoin the identity and row reduce. A zero row on the left means the matrix is singular.

## Solution

(a) $\left[\begin{array}{ccc|ccc}1&2&3&1&0&0\\2&5&3&0&1&0\\1&0&8&0&0&1\end{array}\right]\to\left[\begin{array}{ccc|ccc}1&0&0&-40&16&9\\0&1&0&13&-5&-3\\0&0&1&5&-2&-1\end{array}\right]$, so
$$A^{-1}=\begin{bmatrix}-40&16&9\\13&-5&-3\\5&-2&-1\end{bmatrix}.$$

(b) Row reducing $[A\mid I]$ produces a row of zeros on the left, and $\det(A)=0$, so the matrix is not invertible.
