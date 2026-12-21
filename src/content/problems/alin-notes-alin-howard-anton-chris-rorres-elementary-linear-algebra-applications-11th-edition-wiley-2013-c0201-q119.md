---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 119
question_label: "5"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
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

Show that the following matrices form a basis for $M_{22}$.
$$\begin{bmatrix} 3 & 6 \\ 3 & -6 \end{bmatrix}, \quad \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}, \quad \begin{bmatrix} 0 & -8 \\ -12 & -4 \end{bmatrix}, \quad \begin{bmatrix} 1 & 0 \\ -1 & 2 \end{bmatrix}$$

## Hint

Flatten each matrix to a vector in $\mathbb{R}^4$ and compute the determinant.

## Solution

Flattened to row vectors in $\mathbb{R}^4$, the matrices are
$$(3, 6, 3, -6), \quad (0, -1, -1, 0), \quad (0, -8, -12, -4), \quad (1, 0, -1, 2).$$
Their determinant is $48 \neq 0$, so they are linearly independent. Since $\dim M_{22} = 4$, they form a basis.
