---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 1
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 6)"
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

Each equation becomes one row: the coefficients of $x_1, x_2, x_3$ in order (a missing unknown has coefficient 0) and the constant on the right. Collect the unknowns into one column vector.

## Solution

Write every equation with all three unknowns present, so the coefficients can be read off:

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

So the spl in matrix equation form ($Ax = b$) is

$$
\begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}
=
\begin{pmatrix} 6 \\ 1 \\ 4 \end{pmatrix}.
$$

The augmented matrix attaches the constant column to the coefficient matrix:

$$
\left[\begin{array}{ccc|c}
1 & 2 & 1 & 6 \\
0 & -1 & 1 & 1 \\
4 & 2 & 1 & 4
\end{array}\right].
$$

Each representation carries the same information: one row per equation, one column per unknown, and the constants in the last column.
