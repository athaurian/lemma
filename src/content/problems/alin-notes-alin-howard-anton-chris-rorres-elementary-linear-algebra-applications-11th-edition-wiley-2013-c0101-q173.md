---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q173"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q173.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, verify that $\det(AB) = \det(BA)$ and determine whether the equality $\det(A + B) = \det(A) + \det(B)$ holds.

6. $A = \begin{bmatrix} -1 & 8 & 2 \\ 1 & 0 & -1 \\ -2 & 2 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & -1 & -4 \\ 1 & 1 & 3 \\ 0 & 3 & -1 \end{bmatrix}$

## Hint

Compute $\det(A)$ and $\det(B)$, form $AB$ and $BA$, and compare. Then compute $\det(A + B)$ and test it against $\det(A) + \det(B)$.

## Solution

Expanding along the first row of $A$,
$$\det(A) = -1\begin{vmatrix} 0 & -1 \\ 2 & 2 \end{vmatrix} - 8\begin{vmatrix} 1 & -1 \\ -2 & 2 \end{vmatrix} + 2\begin{vmatrix} 1 & 0 \\ -2 & 2 \end{vmatrix} = -1(2) - 8(0) + 2(2) = 2.$$
Expanding along the first row of $B$,
$$\det(B) = 2\begin{vmatrix} 1 & 3 \\ 3 & -1 \end{vmatrix} - (-1)\begin{vmatrix} 1 & 3 \\ 0 & -1 \end{vmatrix} + (-4)\begin{vmatrix} 1 & 1 \\ 0 & 3 \end{vmatrix} = 2(-10) + 1(-1) - 4(3) = -20 - 1 - 12 = -33.$$
The two products are
$$AB = \begin{bmatrix} 6 & 15 & 26 \\ 2 & -4 & -3 \\ -2 & 10 & 12 \end{bmatrix}, \qquad BA = \begin{bmatrix} 5 & 8 & -3 \\ -6 & 14 & 7 \\ 5 & -2 & -5 \end{bmatrix}.$$
Expanding $\det(AB)$ along its first row,
$$\det(AB) = 6\begin{vmatrix} -4 & -3 \\ 10 & 12 \end{vmatrix} - 15\begin{vmatrix} 2 & -3 \\ -2 & 12 \end{vmatrix} + 26\begin{vmatrix} 2 & -4 \\ -2 & 10 \end{vmatrix} = 6(-18) - 15(18) + 26(12) = -108 - 270 + 312 = -66.$$
Expanding $\det(BA)$ along its first row,
$$\det(BA) = 5\begin{vmatrix} 14 & 7 \\ -2 & -5 \end{vmatrix} - 8\begin{vmatrix} -6 & 7 \\ 5 & -5 \end{vmatrix} + (-3)\begin{vmatrix} -6 & 14 \\ 5 & -2 \end{vmatrix} = 5(-56) - 8(-5) - 3(-58) = -280 + 40 + 174 = -66.$$
So $\det(AB) = \det(BA) = -66$.

Finally,
$$A + B = \begin{bmatrix} 1 & 7 & -2 \\ 2 & 1 & 2 \\ -2 & 5 & 1 \end{bmatrix},$$
and expanding along the first row,
$$\det(A + B) = 1\begin{vmatrix} 1 & 2 \\ 5 & 1 \end{vmatrix} - 7\begin{vmatrix} 2 & 2 \\ -2 & 1 \end{vmatrix} + (-2)\begin{vmatrix} 2 & 1 \\ -2 & 5 \end{vmatrix} = -9 - 42 - 24 = -75,$$
while $\det(A) + \det(B) = 2 - 33 = -31$. Since $-75 \neq -31$, the equality $\det(A + B) = \det(A) + \det(B)$ does not hold.
