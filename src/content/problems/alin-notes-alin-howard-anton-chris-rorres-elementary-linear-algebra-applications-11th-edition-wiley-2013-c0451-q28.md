---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q28.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-26, show that $A$ is normal.

25. $A = \begin{bmatrix} 1+2i & 2+i & -2-i \\ 2+i & 1+i & -i \\ -2-i & -i & 1+i \end{bmatrix}$

## Hint

A matrix is normal when $AA^{*} = A^{*}A$. Compute both products and compare them entry by entry.

## Solution

Write $S = \frac{1}{2}(A+A^{*})$ and $T = \frac{1}{2i}(A-A^{*})$, so that $A = S+iT$ with $S$ and $T$ Hermitian. Here
$$S = \begin{bmatrix} 1 & 2 & -2 \\ 2 & 1 & 0 \\ -2 & 0 & 1 \end{bmatrix}, \qquad T = \begin{bmatrix} 2 & 1 & -1 \\ 1 & 1 & -1 \\ -1 & -1 & 1 \end{bmatrix}.$$
Multiplying,
$$ST = TS = \begin{bmatrix} 6 & 5 & -5 \\ 5 & 3 & -3 \\ -5 & -3 & 3 \end{bmatrix}.$$
Since $S$ and $T$ commute,
$$AA^{*} = (S+iT)(S-iT) = S^2+T^2+i(TS-ST) = S^2+T^2 = S^2+T^2+i(ST-TS) = (S-iT)(S+iT) = A^{*}A.$$
A direct multiplication confirms the common value
$$AA^{*} = A^{*}A = \begin{bmatrix} 15 & 8 & -8 \\ 8 & 8 & -7 \\ -8 & -7 & 8 \end{bmatrix},$$
so $A$ is normal.
