---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q167"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q167.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3–6, find the product by inspection.

4. $\begin{bmatrix}1&2&-5\\-3&-1&0\end{bmatrix}\begin{bmatrix}-4&0&0\\0&3&0\\0&0&2\end{bmatrix}$

## Hint

Multiplying a matrix on the right by a diagonal matrix multiplies each column by the corresponding diagonal entry.

## Solution

The right factor is diagonal, so each column of the product is the corresponding column of the left factor scaled by its diagonal entry:

$$\begin{bmatrix}1&2&-5\\-3&-1&0\end{bmatrix}\begin{bmatrix}-4&0&0\\0&3&0\\0&0&2\end{bmatrix}=\begin{bmatrix}(1)(-4)&(2)(3)&(-5)(2)\\(-3)(-4)&(-1)(3)&(0)(2)\end{bmatrix}=\begin{bmatrix}-4&6&-10\\12&-3&0\end{bmatrix}$$
