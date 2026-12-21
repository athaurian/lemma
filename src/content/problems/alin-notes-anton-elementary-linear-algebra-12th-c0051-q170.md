---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q170"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q170.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7–10, find $A^2$, $A^{-2}$, and $A^{-k}$ (where $k$ is any integer) by inspection.

7. $A=\begin{bmatrix}1&0\\0&-2\end{bmatrix}$

## Hint

For a diagonal matrix, powers are taken entry by entry on the diagonal.

## Solution

Here $A=\operatorname{diag}(1,-2)$. Raising a diagonal matrix to a power raises each diagonal entry to that power:

$$A^2=\operatorname{diag}(1^2,(-2)^2)=\begin{bmatrix}1&0\\0&4\end{bmatrix}$$

$$A^{-2}=\operatorname{diag}(1^{-2},(-2)^{-2})=\begin{bmatrix}1&0\\0&1/4\end{bmatrix}$$

$$A^{-k}=\operatorname{diag}(1^{-k},(-2)^{-k})=\begin{bmatrix}1&0\\0&(-2)^{-k}\end{bmatrix}$$

The $(2,2)$ entry can also be written as $(-1)^k2^{-k}$.
