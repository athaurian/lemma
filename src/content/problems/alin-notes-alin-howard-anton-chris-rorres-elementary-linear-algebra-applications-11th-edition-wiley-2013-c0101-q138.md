---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q138.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, evaluate the determinant of the matrix by first reducing the matrix to row echelon form and then using some combination of row operations and cofactor expansion.

$$\begin{bmatrix} 1 & 3 & 0 \\ -2 & 4 & 1 \\ 5 & -2 & 2 \end{bmatrix}$$

## Hint

Use the $1$ in position $(1,1)$ to clear the rest of the first column.

## Solution

Apply $R_2 \leftarrow R_2 + 2R_1$ and $R_3 \leftarrow R_3 - 5R_1$:
$$\begin{vmatrix} 1 & 3 & 0 \\ -2 & 4 & 1 \\ 5 & -2 & 2 \end{vmatrix} = \begin{vmatrix} 1 & 3 & 0 \\ 0 & 10 & 1 \\ 0 & -17 & 2 \end{vmatrix}.$$
Expanding along the first column,
$$= 1\begin{vmatrix} 10 & 1 \\ -17 & 2 \end{vmatrix} = 20 - (-17) = 37.$$
