---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 5-6, verify that $\det(AB) = \det(BA)$ and determine whether the equality $\det(A + B) = \det(A) + \det(B)$ holds.

5. $A = \begin{bmatrix} 2 & 1 & 0 \\ 3 & 4 & 0 \\ 0 & 0 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & -1 & 3 \\ 7 & 1 & 2 \\ 5 & 0 & 1 \end{bmatrix}$

## Hint

Compute $\det(A)$ and $\det(B)$, form the products $AB$ and $BA$, and compare all four determinants. Then test the second equality on $A + B$.

## Solution

Expanding along the third row of $A$ (only the entry $2$ in position $(3,3)$ is nonzero),
$$\det(A) = 2\begin{vmatrix} 2 & 1 \\ 3 & 4 \end{vmatrix} = 2(8 - 3) = 10.$$
Expanding $\det(B)$ along the first row,
$$\det(B) = 1\begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix} - (-1)\begin{vmatrix} 7 & 2 \\ 5 & 1 \end{vmatrix} + 3\begin{vmatrix} 7 & 1 \\ 5 & 0 \end{vmatrix} = 1(1) + 1(-3) + 3(-5) = 1 - 3 - 15 = -17.$$
The two products are
$$AB = \begin{bmatrix} 9 & -1 & 8 \\ 31 & 1 & 17 \\ 10 & 0 & 2 \end{bmatrix}, \qquad BA = \begin{bmatrix} -1 & -3 & 6 \\ 17 & 11 & 4 \\ 10 & 5 & 2 \end{bmatrix}.$$
Expanding $\det(AB)$ along its third row,
$$\det(AB) = 10\begin{vmatrix} -1 & 8 \\ 1 & 17 \end{vmatrix} + 2\begin{vmatrix} 9 & -1 \\ 31 & 1 \end{vmatrix} = 10(-17 - 8) + 2(9 + 31) = -250 + 80 = -170.$$
For $BA$, expanding along the first row,
$$\det(BA) = -1\begin{vmatrix} 11 & 4 \\ 5 & 2 \end{vmatrix} - (-3)\begin{vmatrix} 17 & 4 \\ 10 & 2 \end{vmatrix} + 6\begin{vmatrix} 17 & 11 \\ 10 & 5 \end{vmatrix} = -1(2) + 3(-6) + 6(-25) = -2 - 18 - 150 = -170.$$
So $\det(AB) = \det(BA) = -170$.

Finally,
$$A + B = \begin{bmatrix} 3 & 0 & 3 \\ 10 & 5 & 2 \\ 5 & 0 & 3 \end{bmatrix},$$
and expanding along the first row,
$$\det(A + B) = 3\begin{vmatrix} 5 & 2 \\ 0 & 3 \end{vmatrix} + 3\begin{vmatrix} 10 & 5 \\ 5 & 0 \end{vmatrix} = 3(15) + 3(-25) = 45 - 75 = -30,$$
while $\det(A) + \det(B) = 10 - 17 = -7$. Since $-30 \neq -7$, the equality $\det(A + B) = \det(A) + \det(B)$ does not hold.

## Rubric Notes

Official answer key: $\det(A + B) \neq \det(A) + \det(B)$.
