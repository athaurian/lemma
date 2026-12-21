---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q52.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, verify that the equations are valid for the matrices in Exercises 5-8.
$$A=\begin{bmatrix}2&-3\\4&4\end{bmatrix},\quad B=\begin{bmatrix}3&1\\5&2\end{bmatrix},\quad C=\begin{bmatrix}2&0\\0&3\end{bmatrix}$$

13. $(ABC)^{-1}=C^{-1}B^{-1}A^{-1}$

## Hint

The inverse of a product reverses the order of the factors.

## Solution

$AB=\begin{bmatrix}-9&-4\\32&12\end{bmatrix}$, so $ABC=\begin{bmatrix}-18&-12\\64&36\end{bmatrix}$ and $(ABC)^{-1}=\frac{1}{120}\begin{bmatrix}36&12\\-64&-18\end{bmatrix}=\begin{bmatrix}\frac{3}{10}&\frac{1}{10}\\-\frac{8}{15}&-\frac{3}{20}\end{bmatrix}$.

On the other side, $C^{-1}=\begin{bmatrix}\frac12&0\\0&\frac13\end{bmatrix}$, $B^{-1}=\begin{bmatrix}2&-1\\-5&3\end{bmatrix}$, $A^{-1}=\begin{bmatrix}\frac15&\frac{3}{20}\\-\frac15&\frac{1}{10}\end{bmatrix}$, and
$$C^{-1}B^{-1}A^{-1}=\begin{bmatrix}\frac{3}{10}&\frac{1}{10}\\-\frac{8}{15}&-\frac{3}{20}\end{bmatrix},$$
which agrees.
