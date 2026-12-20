---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q226"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 5
question_label: "5"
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

$$A = \begin{bmatrix} 3 & 0 & -1 \\ 1 & 1 & 1 \\ 0 & 4 & 2 \end{bmatrix}$$

## Hint

The zero in the first row makes expansion along that row short, and the pivot $3$ clears the first column in one step.

## Solution

(a) Expand along the first row, whose second entry is zero:

$$\det(A) = 3\begin{vmatrix} 1 & 1 \\ 4 & 2 \end{vmatrix} - 0\begin{vmatrix} 1 & 1 \\ 0 & 2 \end{vmatrix} + (-1)\begin{vmatrix} 1 & 1 \\ 0 & 4 \end{vmatrix}$$

$$= 3(2 - 4) - (4 - 0) = -6 - 4 = -10.$$

(b) Introduce a zero below the pivot:

$$R_2 \to R_2 - \tfrac{1}{3}R_1 \quad\Longrightarrow\quad \begin{bmatrix} 3 & 0 & -1 \\ 0 & 1 & \tfrac{4}{3} \\ 0 & 4 & 2 \end{bmatrix}.$$

Expanding along the first column,

$$\det(A) = 3\begin{vmatrix} 1 & \tfrac{4}{3} \\ 4 & 2 \end{vmatrix} = 3\left(2 - \tfrac{16}{3}\right) = 3\left(-\tfrac{10}{3}\right) = -10.$$

Both methods agree.

## Rubric Notes

Official answer key: $-10$.
