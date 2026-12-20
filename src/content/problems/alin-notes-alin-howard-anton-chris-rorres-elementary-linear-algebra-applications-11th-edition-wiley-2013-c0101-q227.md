---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q227"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q227.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

$$A = \begin{bmatrix} -5 & 1 & 4 \\ 3 & 0 & 2 \\ 1 & -2 & 2 \end{bmatrix}$$

## Hint

The middle row contains a zero, so expanding along it leaves only two $2 \times 2$ determinants.

## Solution

(a) Expand along the second row:

$$\det(A) = 3(-1)^{2+1}\begin{vmatrix} 1 & 4 \\ -2 & 2 \end{vmatrix} + 0 + 2(-1)^{2+3}\begin{vmatrix} -5 & 1 \\ 1 & -2 \end{vmatrix}$$

$$= -3(2 + 8) - 2(10 - 1) = -30 - 18 = -48.$$

(b) Interchange rows 1 and 3, which changes the sign of the determinant:

$$\begin{bmatrix} 1 & -2 & 2 \\ 3 & 0 & 2 \\ -5 & 1 & 4 \end{bmatrix}.$$

Then introduce zeros in the first column:

$$R_2 \to R_2 - 3R_1, \quad R_3 \to R_3 + 5R_1 \quad\Longrightarrow\quad \begin{bmatrix} 1 & -2 & 2 \\ 0 & 6 & -4 \\ 0 & -9 & 14 \end{bmatrix}.$$

Hence

$$\det(A) = -(1)\begin{vmatrix} 6 & -4 \\ -9 & 14 \end{vmatrix} = -(84 - 36) = -48.$$

Both methods agree.
