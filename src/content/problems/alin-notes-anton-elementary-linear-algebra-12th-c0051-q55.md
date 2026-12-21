---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q55.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, use the given information to find $A$.

16. $(5A^T)^{-1}=\begin{bmatrix}-3&-1\\5&2\end{bmatrix}$

## Hint

Invert both sides to get $5A^T$, then transpose.

## Solution

$\det\begin{bmatrix}-3&-1\\5&2\end{bmatrix}=-6+5=-1$, so its inverse is $\begin{bmatrix}-2&-1\\5&3\end{bmatrix}$. Hence $5A^T=\begin{bmatrix}-2&-1\\5&3\end{bmatrix}$, so
$$A^T=\frac15\begin{bmatrix}-2&-1\\5&3\end{bmatrix}=\begin{bmatrix}-\frac25&-\frac15\\1&\frac35\end{bmatrix},\qquad A=\begin{bmatrix}-\frac25&1\\-\frac15&\frac35\end{bmatrix}.$$
