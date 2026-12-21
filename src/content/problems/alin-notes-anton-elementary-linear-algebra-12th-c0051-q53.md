---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q53.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, verify that the equations are valid for the matrices in Exercises 5-8.
$$A=\begin{bmatrix}2&-3\\4&4\end{bmatrix},\quad B=\begin{bmatrix}3&1\\5&2\end{bmatrix},\quad C=\begin{bmatrix}2&0\\0&3\end{bmatrix}$$

14. $(ABC)^T=C^TB^TA^T$

## Hint

The transpose of a product is the product of the transposes in reverse order.

## Solution

$ABC=\begin{bmatrix}-18&-12\\64&36\end{bmatrix}$, so $(ABC)^T=\begin{bmatrix}-18&64\\-12&36\end{bmatrix}$.

Also $C^TB^TA^T=\begin{bmatrix}2&0\\0&3\end{bmatrix}\begin{bmatrix}3&5\\1&2\end{bmatrix}\begin{bmatrix}2&4\\-3&4\end{bmatrix}=\begin{bmatrix}6&10\\3&6\end{bmatrix}\begin{bmatrix}2&4\\-3&4\end{bmatrix}=\begin{bmatrix}-18&64\\-12&36\end{bmatrix}$.
