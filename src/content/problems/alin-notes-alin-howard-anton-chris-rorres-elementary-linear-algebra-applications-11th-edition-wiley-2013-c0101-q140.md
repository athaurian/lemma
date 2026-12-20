---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q140.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, evaluate the determinant of the matrix by first reducing the matrix to row echelon form and then using some combination of row operations and cofactor expansion.

$$\begin{bmatrix} 1 & -2 & 3 & 1 \\ 5 & -9 & 6 & 3 \\ -1 & 2 & -6 & -2 \\ 2 & 8 & 6 & 1 \end{bmatrix}$$

## Hint

Use the $1$ in position $(1,1)$ to clear the rest of the first column, then continue elimination.

## Solution

Apply $R_2 \leftarrow R_2 - 5R_1$, $R_3 \leftarrow R_3 + R_1$, $R_4 \leftarrow R_4 - 2R_1$:
$$\begin{vmatrix} 1 & -2 & 3 & 1 \\ 0 & 1 & -9 & -2 \\ 0 & 0 & -3 & -1 \\ 0 & 12 & 0 & -1 \end{vmatrix}.$$
Then $R_4 \leftarrow R_4 - 12R_2$:
$$\begin{vmatrix} 1 & -2 & 3 & 1 \\ 0 & 1 & -9 & -2 \\ 0 & 0 & -3 & -1 \\ 0 & 0 & 108 & 23 \end{vmatrix}.$$
Expanding successively along the first columns leaves
$$1 \cdot 1 \cdot \begin{vmatrix} -3 & -1 \\ 108 & 23 \end{vmatrix} = (-3)(23) - (-1)(108) = -69 + 108 = 39.$$
