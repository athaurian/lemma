---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q168"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q168.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3–6, find the product by inspection.

5. $\begin{bmatrix}5&0&0\\0&2&0\\0&0&-3\end{bmatrix}\begin{bmatrix}-3&2&0&4&-4\\1&-5&3&0&3\\-6&2&2&2&2\end{bmatrix}$

## Hint

Multiplying a matrix on the left by a diagonal matrix multiplies each row by the corresponding diagonal entry.

## Solution

The left factor is diagonal, so each row of the product is the corresponding row of the right factor scaled by its diagonal entry:

$$\begin{bmatrix}5&0&0\\0&2&0\\0&0&-3\end{bmatrix}\begin{bmatrix}-3&2&0&4&-4\\1&-5&3&0&3\\-6&2&2&2&2\end{bmatrix}=\begin{bmatrix}-15&10&0&20&-20\\2&-10&6&0&6\\18&-6&-6&-6&-6\end{bmatrix}$$
