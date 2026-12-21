---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q54.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, use the given information to find $A$.

15. $(7A)^{-1}=\begin{bmatrix}-3&1\\5&-2\end{bmatrix}$

## Hint

Invert both sides, then undo the scalar factor.

## Solution

Since $(7A)^{-1}=\begin{bmatrix}-3&1\\5&-2\end{bmatrix}$ has determinant $1$, its inverse is $\begin{bmatrix}-2&-1\\-5&-3\end{bmatrix}$. Hence $7A=\begin{bmatrix}-2&-1\\-5&-3\end{bmatrix}$ and
$$A=\frac17\begin{bmatrix}-2&-1\\-5&-3\end{bmatrix}=\begin{bmatrix}-\frac27&-\frac17\\-\frac57&-\frac37\end{bmatrix}.$$
