---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 1
question_label: "Contoh 5"
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 5: Penyajian spl dengan persamaan matriks.

Diberikan spl:

$$
\begin{aligned}
x_1 + 2x_2 + x_3 &= 6 \\
-x_2 + x_3 &= 1 \\
4x_1 + 2x_2 + x_3 &= 4
\end{aligned}
$$

## Hint

Each equation becomes one row: the coefficients of $x_1, x_2, x_3$ on the left and the constant on the right. Collect the unknowns into one column vector.

## Solution

Write each equation with all three unknowns present, so that the coefficients can be read off:

$$
\begin{aligned}
1\cdot x_1 + 2x_2 + 1\cdot x_3 &= 6 \\
0\cdot x_1 + (-1)x_2 + 1\cdot x_3 &= 1 \\
4x_1 + 2x_2 + 1\cdot x_3 &= 4
\end{aligned}
$$

The coefficient matrix, the unknown vector and the constant vector are

$$
A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{pmatrix},
\quad
x = \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix},
\quad
b = \begin{pmatrix} 6 \\ 1 \\ 4 \end{pmatrix}.
$$

So the SPL in matrix equation form is $Ax = b$:

$$
\begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}
=
\begin{pmatrix} 6 \\ 1 \\ 4 \end{pmatrix}.
$$

The augmented matrix (matriks diperbesar) is the coefficient matrix with the constant column attached on the right:

$$
\left[\begin{array}{ccc|c}
1 & 2 & 1 & 6 \\
0 & -1 & 1 & 1 \\
4 & 2 & 1 & 4
\end{array}\right].
$$

The augmented matrix carries exactly the same information as the original system: one row per equation, one column per unknown, and the constants in the last column.