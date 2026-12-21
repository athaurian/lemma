---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q177"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q177.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13–14, compute the indicated quantity.

14. $\begin{bmatrix}1&0\\0&-1\end{bmatrix}^{1000}$

## Hint

A diagonal matrix raised to a power is diagonal, with each diagonal entry raised to that power.

## Solution

$$\begin{bmatrix}1&0\\0&-1\end{bmatrix}^{1000}=\begin{bmatrix}1^{1000}&0\\0&(-1)^{1000}\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}=I_2$$

The even exponent gives $(-1)^{1000}=1$.
