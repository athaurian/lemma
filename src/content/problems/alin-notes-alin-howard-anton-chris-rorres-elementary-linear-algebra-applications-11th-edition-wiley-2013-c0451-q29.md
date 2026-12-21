---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q29.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-26, show that $A$ is normal.

26. $A = \begin{bmatrix} 2+2i & i & 1-i \\ i & -2i & 1-3i \\ 1-i & 1-3i & -3+8i \end{bmatrix}$

## Hint

Compute $AA^{*}$ and $A^{*}A$ and check that they are equal.

## Solution

Writing $A = S+iT$ with $S = \frac{1}{2}(A+A^{*})$ Hermitian and $T = \frac{1}{2i}(A-A^{*})$ Hermitian,
$$S = \begin{bmatrix} 2 & 0 & 1 \\ 0 & 0 & 1 \\ 1 & 1 & -3 \end{bmatrix}, \qquad T = \begin{bmatrix} 2 & 1 & -1 \\ 1 & -2 & -3 \\ -1 & -3 & 8 \end{bmatrix}.$$
These commute, $ST = TS$ (direct multiplication), and therefore
$$AA^{*} = (S+iT)(S-iT) = S^2+T^2+i(TS-ST) = S^2+T^2+i(ST-TS) = (S-iT)(S+iT) = A^{*}A.$$
A direct multiplication confirms the common value
$$AA^{*} = A^{*}A = \begin{bmatrix} 11 & 4 & -14 \\ 4 & 15 & -22 \\ -14 & -22 & 85 \end{bmatrix},$$
so $A$ is normal.
