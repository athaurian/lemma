---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q168"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q168.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, verify that $\det(kA) = k^{n}\det(A)$.

1. $A = \begin{bmatrix} -1 & 2 \\ 3 & 4 \end{bmatrix}$; $k = 2$

## Hint

A is $2 \times 2$, so $n = 2$. Compute $\det(A)$, scale every entry of $A$ by $k$, and compare $\det(kA)$ with $k^{2}\det(A)$.

## Solution

Here $n = 2$ because $A$ is $2 \times 2$. First,
$$\det(A) = \begin{vmatrix} -1 & 2 \\ 3 & 4 \end{vmatrix} = (-1)(4) - (2)(3) = -4 - 6 = -10.$$
Multiplying every entry of $A$ by $k = 2$ gives
$$kA = 2A = \begin{bmatrix} -2 & 4 \\ 6 & 8 \end{bmatrix},$$
so
$$\det(kA) = \begin{vmatrix} -2 & 4 \\ 6 & 8 \end{vmatrix} = (-2)(8) - (4)(6) = -16 - 24 = -40.$$
On the other side,
$$k^{n}\det(A) = 2^{2}(-10) = 4(-10) = -40.$$
Both sides equal $-40$, so $\det(kA) = k^{n}\det(A)$ holds for this matrix.
