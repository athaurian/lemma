---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q225"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q225.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

$$A = \begin{bmatrix} -1 & -2 & -3 \\ -4 & -5 & -6 \\ -7 & -8 & -9 \end{bmatrix}$$

## Hint

The rows are equally spaced, so expect the rows to be linearly dependent, but carry out both requested methods to confirm it.

## Solution

(a) Expand along the first row:

$$\det(A) = (-1)\begin{vmatrix} -5 & -6 \\ -8 & -9 \end{vmatrix} - (-2)\begin{vmatrix} -4 & -6 \\ -7 & -9 \end{vmatrix} + (-3)\begin{vmatrix} -4 & -5 \\ -7 & -8 \end{vmatrix}$$

$$= (-1)(45 - 48) + 2(36 - 42) - 3(32 - 35) = 3 - 12 + 9 = 0.$$

(b) Eliminate the first column below the pivot:

$$R_2 \to R_2 - 4R_1, \quad R_3 \to R_3 - 7R_1 \quad\Longrightarrow\quad \begin{bmatrix} -1 & -2 & -3 \\ 0 & 3 & 6 \\ 0 & 6 & 12 \end{bmatrix}.$$

Then $R_3 \to R_3 - 2R_2$ produces a row of zeros:

$$\begin{bmatrix} -1 & -2 & -3 \\ 0 & 3 & 6 \\ 0 & 0 & 0 \end{bmatrix} \quad\Longrightarrow\quad \det(A) = 0.$$

Indeed $R_3 = 2R_2 - R_1$ in the original matrix, so the rows are linearly dependent.

Both methods agree.
