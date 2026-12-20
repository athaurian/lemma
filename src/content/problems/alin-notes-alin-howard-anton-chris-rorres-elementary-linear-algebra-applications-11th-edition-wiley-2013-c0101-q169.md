---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q169.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, verify that $\det(kA) = k^{n}\det(A)$.

2. $A = \begin{bmatrix} 2 & 2 \\ 5 & -2 \end{bmatrix}$; $k = -4$

## Hint

A is $2 \times 2$, so $n = 2$. Compute $\det(A)$, multiply $A$ by $k$, and check that the determinant of the result equals $k^{2}\det(A)$.

## Solution

Here $n = 2$. First,
$$\det(A) = \begin{vmatrix} 2 & 2 \\ 5 & -2 \end{vmatrix} = (2)(-2) - (2)(5) = -4 - 10 = -14.$$
With $k = -4$,
$$kA = -4A = \begin{bmatrix} -8 & -8 \\ -20 & 8 \end{bmatrix},$$
so
$$\det(kA) = \begin{vmatrix} -8 & -8 \\ -20 & 8 \end{vmatrix} = (-8)(8) - (-8)(-20) = -64 - 160 = -224.$$
On the other side,
$$k^{n}\det(A) = (-4)^{2}(-14) = 16(-14) = -224.$$
Both sides equal $-224$, so the identity is verified.
