---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q136.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, evaluate the determinant of the matrix by first reducing the matrix to row echelon form and then using some combination of row operations and cofactor expansion.

$$\begin{bmatrix} 3 & 6 & -9 \\ 0 & 0 & -2 \\ -2 & 1 & 5 \end{bmatrix}$$

## Hint

Factor $3$ out of row 1, clear the first column, then interchange two rows to get a triangular matrix.

## Solution

Factor $3$ out of row 1:
$$\begin{vmatrix} 3 & 6 & -9 \\ 0 & 0 & -2 \\ -2 & 1 & 5 \end{vmatrix} = 3\begin{vmatrix} 1 & 2 & -3 \\ 0 & 0 & -2 \\ -2 & 1 & 5 \end{vmatrix}.$$
Apply $R_3 \leftarrow R_3 + 2R_1$:
$$3\begin{vmatrix} 1 & 2 & -3 \\ 0 & 0 & -2 \\ 0 & 5 & -1 \end{vmatrix}.$$
Interchanging rows 2 and 3 changes the sign:
$$-3\begin{vmatrix} 1 & 2 & -3 \\ 0 & 5 & -1 \\ 0 & 0 & -2 \end{vmatrix} = -3(1)(5)(-2) = 30.$$
