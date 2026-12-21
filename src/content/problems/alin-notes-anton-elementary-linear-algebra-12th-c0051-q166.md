---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q166"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q166.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3–6, find the product by inspection.

3. $\begin{bmatrix}3&0&0\\0&-1&0\\0&0&2\end{bmatrix}\begin{bmatrix}2&1\\-4&1\\2&5\end{bmatrix}$

## Hint

Multiplying a matrix on the left by a diagonal matrix multiplies each row by the corresponding diagonal entry.

## Solution

The left factor is diagonal, so each row of the product is the corresponding row of the right factor scaled by its diagonal entry:

$$\begin{bmatrix}3&0&0\\0&-1&0\\0&0&2\end{bmatrix}\begin{bmatrix}2&1\\-4&1\\2&5\end{bmatrix}=\begin{bmatrix}3\cdot2&3\cdot1\\(-1)(-4)&(-1)(1)\\2\cdot2&2\cdot5\end{bmatrix}=\begin{bmatrix}6&3\\4&-1\\4&10\end{bmatrix}$$
