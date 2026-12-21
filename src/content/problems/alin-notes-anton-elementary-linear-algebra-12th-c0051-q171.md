---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q171"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q171.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7–10, find $A^2$, $A^{-2}$, and $A^{-k}$ (where $k$ is any integer) by inspection.

8. $A=\begin{bmatrix}-6&0&0\\0&3&0\\0&0&5\end{bmatrix}$

## Hint

For a diagonal matrix, powers are taken entry by entry on the diagonal.

## Solution

Here $A=\operatorname{diag}(-6,3,5)$, so each power is applied to the diagonal entries:

$$A^2=\operatorname{diag}(36,9,25)=\begin{bmatrix}36&0&0\\0&9&0\\0&0&25\end{bmatrix}$$

$$A^{-2}=\operatorname{diag}\left(\frac{1}{36},\frac{1}{9},\frac{1}{25}\right)=\begin{bmatrix}1/36&0&0\\0&1/9&0\\0&0&1/25\end{bmatrix}$$

$$A^{-k}=\operatorname{diag}\left((-6)^{-k},3^{-k},5^{-k}\right)=\begin{bmatrix}(-6)^{-k}&0&0\\0&3^{-k}&0\\0&0&5^{-k}\end{bmatrix}$$
