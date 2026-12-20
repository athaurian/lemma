---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q183"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q183.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, find the values of $k$ for which the matrix $A$ is invertible.

16. $A = \begin{bmatrix} k & 2 \\ 2 & k \end{bmatrix}$

## Hint

Compute $\det(A)$, factor it as a difference of squares, and exclude the values of $k$ where it is zero.

## Solution

$$\det(A) = \begin{vmatrix} k & 2 \\ 2 & k \end{vmatrix} = k^{2} - 4 = (k - 2)(k + 2).$$
The matrix is invertible exactly when $\det(A) \neq 0$, that is, when $(k - 2)(k + 2) \neq 0$. Therefore $A$ is invertible for
$$k \neq 2 \quad \text{and} \quad k \neq -2.$$
