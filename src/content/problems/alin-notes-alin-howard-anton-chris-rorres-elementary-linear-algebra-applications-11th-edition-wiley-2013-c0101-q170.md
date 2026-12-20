---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q170"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q170.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, verify that $\det(kA) = k^{n}\det(A)$.

3. $A = \begin{bmatrix} 2 & -1 & 3 \\ 3 & 2 & 1 \\ 1 & 4 & 5 \end{bmatrix}$; $k = -2$

## Hint

A is $3 \times 3$, so $n = 3$. Expand $\det(A)$ along the first row, then compare $\det(kA)$ with $k^{3}\det(A)$.

## Solution

Here $n = 3$. Expanding along the first row,
$$\det(A) = 2\begin{vmatrix} 2 & 1 \\ 4 & 5 \end{vmatrix} - (-1)\begin{vmatrix} 3 & 1 \\ 1 & 5 \end{vmatrix} + 3\begin{vmatrix} 3 & 2 \\ 1 & 4 \end{vmatrix} = 2(6) + 1(14) + 3(10) = 12 + 14 + 30 = 56.$$
With $k = -2$,
$$kA = -2A = \begin{bmatrix} -4 & 2 & -6 \\ -6 & -4 & -2 \\ -2 & -8 & -10 \end{bmatrix}.$$
Expanding $\det(kA)$ along the first row,
$$\det(kA) = -4\begin{vmatrix} -4 & -2 \\ -8 & -10 \end{vmatrix} - 2\begin{vmatrix} -6 & -2 \\ -2 & -10 \end{vmatrix} + (-6)\begin{vmatrix} -6 & -4 \\ -2 & -8 \end{vmatrix}.$$
Each $2 \times 2$ determinant is
$$\begin{aligned} \begin{vmatrix} -4 & -2 \\ -8 & -10 \end{vmatrix} &= 24, \\ \begin{vmatrix} -6 & -2 \\ -2 & -10 \end{vmatrix} &= 56, \\ \begin{vmatrix} -6 & -4 \\ -2 & -8 \end{vmatrix} &= 40, \end{aligned}$$
so
$$\det(kA) = -4(24) - 2(56) - 6(40) = -96 - 112 - 240 = -448.$$
On the other side,
$$k^{3}\det(A) = (-2)^{3}(56) = (-8)(56) = -448.$$
Both sides equal $-448$, so the identity is verified.
