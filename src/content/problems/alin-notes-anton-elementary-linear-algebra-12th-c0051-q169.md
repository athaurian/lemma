---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q169.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3–6, find the product by inspection.

6. $\begin{bmatrix}2&0&0\\0&-1&0\\0&0&4\end{bmatrix}\begin{bmatrix}4&-1&3\\1&2&0\\-5&1&-2\end{bmatrix}$

## Hint

Multiplying a matrix on the left by a diagonal matrix multiplies each row by the corresponding diagonal entry.

## Solution

The left factor is diagonal, so each row of the product is the corresponding row of the right factor scaled by its diagonal entry:

$$\begin{bmatrix}2&0&0\\0&-1&0\\0&0&4\end{bmatrix}\begin{bmatrix}4&-1&3\\1&2&0\\-5&1&-2\end{bmatrix}=\begin{bmatrix}8&-2&6\\-1&-2&0\\-20&4&-8\end{bmatrix}$$
