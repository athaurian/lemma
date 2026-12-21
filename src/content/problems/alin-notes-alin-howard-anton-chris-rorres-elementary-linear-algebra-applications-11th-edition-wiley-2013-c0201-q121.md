---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 121
question_label: "7"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 219)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, show that the set of vectors is not a basis for $\mathbb{R}^3$.

(a) $\{(2, -3, 1), (4, 1, 1), (0, -7, 1)\}$

(b) $\{(1, 6, 4), (2, 4, -1), (-1, 2, 5)\}$

## Hint

Three vectors in $\mathbb{R}^3$ fail to be a basis exactly when their determinant is zero.

## Solution

(a)
$$\begin{vmatrix} 2 & -3 & 1 \\ 4 & 1 & 1 \\ 0 & -7 & 1 \end{vmatrix} = 0,$$
so the vectors are linearly dependent and do not form a basis.

(b)
$$\begin{vmatrix} 1 & 6 & 4 \\ 2 & 4 & -1 \\ -1 & 2 & 5 \end{vmatrix} = 0,$$
so these vectors are also linearly dependent, not a basis.
