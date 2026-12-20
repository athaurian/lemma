---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q171"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q171.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, verify that $\det(kA) = k^{n}\det(A)$.

4. $A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 2 & 3 \\ 0 & 1 & -2 \end{bmatrix}$; $k = 3$

## Hint

A is $3 \times 3$, so $n = 3$. The first column has two zeros, so expand $\det(A)$ along it.

## Solution

Here $n = 3$. Expanding along the first column,
$$\det(A) = 1\begin{vmatrix} 2 & 3 \\ 1 & -2 \end{vmatrix} - 0 + 0 = (2)(-2) - (3)(1) = -4 - 3 = -7.$$
With $k = 3$,
$$kA = 3A = \begin{bmatrix} 3 & 3 & 3 \\ 0 & 6 & 9 \\ 0 & 3 & -6 \end{bmatrix}.$$
Expanding along the first column again,
$$\det(kA) = 3\begin{vmatrix} 6 & 9 \\ 3 & -6 \end{vmatrix} = 3((6)(-6) - (9)(3)) = 3(-36 - 27) = 3(-63) = -189.$$
On the other side,
$$k^{3}\det(A) = 3^{3}(-7) = 27(-7) = -189.$$
Both sides equal $-189$, so the identity is verified.
