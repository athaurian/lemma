---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 142
question_label: "28"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 221)"
rubric_files: []
has_diagram: false
---

## Problem

The basis that we gave for $M_{22}$ in Example 4 consisted of noninvertible matrices. Do you think that there is a basis for $M_{22}$ consisting of invertible matrices? Justify your answer.

## Hint

Try the identity, a permutation matrix, and diagonal matrices with one negative entry.

## Solution

Yes. Consider
$$I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \quad P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \quad D_1 = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}, \quad D_2 = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}.$$
All four are invertible, with determinants $1, -1, -1, 1$. Flattened to row vectors they are $(1,0,0,1)$, $(0,1,1,0)$, $(1,0,0,-1)$, $(0,1,-1,0)$, and the matrix
$$\begin{bmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 1 & 0 & 0 & -1 \\ 0 & 1 & -1 & 0 \end{bmatrix}$$
has determinant $4 \neq 0$ (the first and third rows give independent vectors in coordinates 1 and 4, and the second and fourth in coordinates 2 and 3). Hence they are linearly independent and form a basis of $M_{22}$ consisting of invertible matrices.
