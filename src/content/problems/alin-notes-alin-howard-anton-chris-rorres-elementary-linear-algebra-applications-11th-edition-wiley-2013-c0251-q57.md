---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 57
question_label: "4.8 Exercise 26"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q57.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Confirm the results stated in Theorem 4.8.7 for the matrix

$$A = \begin{bmatrix} -2 & -5 & 8 & 0 & -17 \\ 1 & 3 & -5 & 1 & 5 \\ 3 & 11 & -19 & 7 & 1 \\ 1 & 7 & -13 & 5 & -3 \end{bmatrix}.$$

## Hint

Theorem 4.8.7 says that the row space and null space are orthogonal complements in $\mathbb{R}^n$, and the column space and null space of $A^T$ are orthogonal complements in $\mathbb{R}^m$. Compute bases for all four spaces and check dimensions and orthogonality.

## Solution

The rank of $A$ is 3. Computing bases:

- Row space (dimension 3): $\{(-2, -5, 8, 0, -17),\ (0, -1, 2, -2, 7),\ (0, 0, 0, -8, 40)\}$
- Null space (dimension 2): $\{(-1, 2, 1, 0, 0),\ (-1, -3, 0, 5, 1)\}$
- Column space (dimension 3): $\{(-2, 1, 3, 1),\ (-5, 3, 11, 7),\ (0, 1, 7, 5)\}$
- Null space of $A^T$ (dimension 1): $\{(-2, -7, 1, 0)\}$

In $\mathbb{R}^5$: $3 + 2 = 5$, and every row-space basis vector is orthogonal to every null-space basis vector, for example $(-2, -5, 8, 0, -17) \cdot (-1, 2, 1, 0, 0) = 2 - 10 + 8 = 0$. So the row space and null space are orthogonal complements.

In $\mathbb{R}^4$: $3 + 1 = 4$, and every column-space basis vector is orthogonal to $(-2, -7, 1, 0)$, for example $(-2, 1, 3, 1) \cdot (-2, -7, 1, 0) = 4 - 7 + 3 = 0$. So the column space and the null space of $A^T$ are orthogonal complements.
