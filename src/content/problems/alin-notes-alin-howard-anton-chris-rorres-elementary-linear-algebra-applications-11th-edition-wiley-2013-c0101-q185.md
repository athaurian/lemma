---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q185.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, find the values of $k$ for which the matrix $A$ is invertible.

18. $A = \begin{bmatrix} 1 & 2 & 0 \\ k & 1 & k \\ 0 & 2 & 1 \end{bmatrix}$

## Hint

Expand $\det(A)$ along the first row. The result is linear in $k$, so exclude the single value where it vanishes.

## Solution

Expanding along the first row,
$$\det(A) = 1\begin{vmatrix} 1 & k \\ 2 & 1 \end{vmatrix} - 2\begin{vmatrix} k & k \\ 0 & 1 \end{vmatrix} + 0\begin{vmatrix} k & 1 \\ 0 & 2 \end{vmatrix} = (1 - 2k) - 2(k - 0) + 0.$$
Simplifying,
$$\det(A) = 1 - 2k - 2k = 1 - 4k.$$
The matrix is invertible exactly when $\det(A) \neq 0$, that is, when $k \neq \frac{1}{4}$. Therefore $A$ is invertible for
$$k \neq \frac{1}{4}.$$
