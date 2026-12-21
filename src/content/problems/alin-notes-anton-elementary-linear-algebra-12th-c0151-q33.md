---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q33.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

33. Let

$$A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$$

Assuming that $\det(A) = -7$, find

a. $\det(3A)$ b. $\det(A^{-1})$ c. $\det(2A^{-1})$ d. $\det((2A)^{-1})$ e. $\det\begin{bmatrix} a & g & d \\ b & h & e \\ c & i & f \end{bmatrix}$

## Hint

Use $\det(kA) = k^n \det(A)$ for $n \times n$ matrices, $\det(A^{-1}) = 1/\det(A)$, and $\det(A^{T}) = \det(A)$.

## Solution

Here $n = 3$ and $\det(A) = -7$.

a. $\det(3A) = 3^3 \det(A) = 27(-7) = -189$.
b. $\det(A^{-1}) = \frac{1}{\det(A)} = -\frac{1}{7}$.
c. $\det(2A^{-1}) = 2^3 \det(A^{-1}) = 8\left(-\frac{1}{7}\right) = -\frac{8}{7}$.
d. $\det((2A)^{-1}) = \frac{1}{\det(2A)} = \frac{1}{8(-7)} = -\frac{1}{56}$.
e. The matrix is $A^{T}$ with its second and third rows interchanged, so its determinant is $-\det(A^{T}) = -\det(A) = 7$.
