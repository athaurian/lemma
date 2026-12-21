---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q173"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q173.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7–10, find $A^2$, $A^{-2}$, and $A^{-k}$ (where $k$ is any integer) by inspection.

10. $A=\begin{bmatrix}-2&0&0&0\\0&-4&0&0\\0&0&-3&0\\0&0&0&2\end{bmatrix}$

## Hint

For a diagonal matrix, powers are taken entry by entry on the diagonal.

## Solution

Here $A=\operatorname{diag}(-2,-4,-3,2)$, so each power is applied to the diagonal entries:

$$A^2=\operatorname{diag}(4,16,9,4)=\begin{bmatrix}4&0&0&0\\0&16&0&0\\0&0&9&0\\0&0&0&4\end{bmatrix}$$

$$A^{-2}=\operatorname{diag}\left(\frac{1}{4},\frac{1}{16},\frac{1}{9},\frac{1}{4}\right)=\begin{bmatrix}1/4&0&0&0\\0&1/16&0&0\\0&0&1/9&0\\0&0&0&1/4\end{bmatrix}$$

$$A^{-k}=\operatorname{diag}\left((-2)^{-k},(-4)^{-k},(-3)^{-k},2^{-k}\right)=\begin{bmatrix}(-2)^{-k}&0&0&0\\0&(-4)^{-k}&0&0\\0&0&(-3)^{-k}&0\\0&0&0&2^{-k}\end{bmatrix}$$
