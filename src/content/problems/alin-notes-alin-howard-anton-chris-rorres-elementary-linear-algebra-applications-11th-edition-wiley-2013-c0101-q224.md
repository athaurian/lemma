---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q224"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 749, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

$$A = \begin{bmatrix} -1 & 5 & 2 \\ 0 & 2 & -1 \\ -3 & 1 & 1 \end{bmatrix}$$

## Hint

The first column already contains a zero, so expanding along it costs only two $2 \times 2$ determinants.

## Solution

(a) Expand along the first column. The cofactor of the $(3,1)$ entry has sign $(-1)^{3+1} = +1$:

$$\det(A) = (-1)\begin{vmatrix} 2 & -1 \\ 1 & 1 \end{vmatrix} - 0\begin{vmatrix} 5 & 2 \\ 1 & 1 \end{vmatrix} + (-3)\begin{vmatrix} 5 & 2 \\ 2 & -1 \end{vmatrix}$$

$$= (-1)(2 + 1) + (-3)(-5 - 4) = -3 + 27 = 24.$$

(b) Use row 1 to introduce a zero in the first column of row 3:

$$R_3 \to R_3 - 3R_1 \quad\Longrightarrow\quad \begin{bmatrix} -1 & 5 & 2 \\ 0 & 2 & -1 \\ 0 & -14 & -5 \end{bmatrix}.$$

Expanding along the first column of this matrix,

$$\det(A) = (-1)\begin{vmatrix} 2 & -1 \\ -14 & -5 \end{vmatrix} = (-1)(-10 - 14) = 24.$$

Both methods agree.

## Rubric Notes

Official answer key: $24$.
