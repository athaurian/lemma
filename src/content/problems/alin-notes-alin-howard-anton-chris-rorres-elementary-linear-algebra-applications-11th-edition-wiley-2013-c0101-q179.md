---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q179.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, use determinants to decide whether the given matrix is invertible.

12. $A = \begin{bmatrix} 1 & 0 & -1 \\ 9 & -1 & 4 \\ 8 & 9 & -1 \end{bmatrix}$

## Hint

The zero in the first row shortens the expansion. Expand along the first row and keep careful track of the signs.

## Solution

Expanding along the first row,
$$\det(A) = \begin{vmatrix} 1 & 0 & -1 \\ 9 & -1 & 4 \\ 8 & 9 & -1 \end{vmatrix} = 1\begin{vmatrix} -1 & 4 \\ 9 & -1 \end{vmatrix} - 0\begin{vmatrix} 9 & 4 \\ 8 & -1 \end{vmatrix} + (-1)\begin{vmatrix} 9 & -1 \\ 8 & 9 \end{vmatrix}.$$
Now
$$\begin{vmatrix} -1 & 4 \\ 9 & -1 \end{vmatrix} = 1 - 36 = -35, \qquad \begin{vmatrix} 9 & -1 \\ 8 & 9 \end{vmatrix} = 81 + 8 = 89,$$
so
$$\det(A) = 1(-35) + (-1)(89) = -124.$$
Since $\det(A) = -124 \neq 0$, the matrix $A$ is invertible.
