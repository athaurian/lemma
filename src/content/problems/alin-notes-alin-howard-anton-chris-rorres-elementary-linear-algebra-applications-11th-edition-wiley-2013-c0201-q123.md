---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 123
question_label: "9"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 219)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the following matrices do not form a basis for $M_{22}$.
$$\begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}, \quad \begin{bmatrix} 2 & -2 \\ 3 & 2 \end{bmatrix}, \quad \begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix}, \quad \begin{bmatrix} 0 & -1 \\ 1 & 1 \end{bmatrix}$$

## Hint

Four matrices in $M_{22}$ form a basis exactly when their flattened vectors in $\mathbb{R}^4$ have nonzero determinant.

## Solution

The flattened vectors are $(1, 0, 1, 1)$, $(2, -2, 3, 2)$, $(1, -1, 1, 0)$, $(0, -1, 1, 1)$. Their determinant is
$$\begin{vmatrix} 1 & 0 & 1 & 1 \\ 2 & -2 & 3 & 2 \\ 1 & -1 & 1 & 0 \\ 0 & -1 & 1 & 1 \end{vmatrix} = 0,$$
so the four matrices are linearly dependent and do not form a basis for the 4-dimensional space $M_{22}$.
