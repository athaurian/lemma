---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 15
question_label: "Latihan 5"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 57)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 5

Selesaikan spl berikut

$$
\left[\begin{array}{cccc|c}
1 & 3 & 0 & 4 & 8 \\
0 & 0 & 2 & 2 & 0
\end{array}\right]
$$

$$
\left[\begin{array}{cccc|c}
1 & 2 & 0 & 0 & 1 \\
1 & 1 & 1 & 0 & 0 \\
0 & 2 & 1 & 1 & 8
\end{array}\right]
$$

$$
\left[\begin{array}{cccc|c}
1 & 2 & 0 & 0 & 1 \\
2 & 4 & 0 & 0 & 0 \\
0 & 2 & 1 & 1 & 0
\end{array}\right]
$$

Banyaknya unknown > banyaknya persamaan.

Pasti terdapat parameter bebas, maka tidak mungkin mempunyai tepat satu solusi.

Mempunyai tak hingga banyak solusi atau tidak konsisten.

## Hint

Reduce each augmented matrix. With more unknowns than equations, a consistent system keeps at least one free parameter, while an inconsistent one produces a row $[0\ \cdots\ 0 \mid c]$ with $c \ne 0$.

## Solution

First matrix: it already is in eselon baris, with equations

$$x_1 + 3x_2 + 4x_4 = 8, \qquad 2x_3 + 2x_4 = 0.$$

The second equation gives $x_3 = -x_4$. With $x_2 = s$ and $x_4 = t$: $x_1 = 8 - 3s - 4t$. Tak hingga banyak solusi, with two free parameters.

Second matrix, $R_2 \leftarrow R_2 - R_1$, then $R_2 \leftarrow -R_2$, then $R_3 \leftarrow R_3 - 2R_2$:

$$
\left[\begin{array}{cccc|c}
1 & 2 & 0 & 0 & 1 \\
0 & 1 & -1 & 0 & 1 \\
0 & 0 & 3 & 1 & 6
\end{array}\right].
$$

With $x_4 = t$: $x_3 = 2 - \tfrac{t}{3}$, $x_2 = 3 - \tfrac{t}{3}$, $x_1 = -5 + \tfrac{2t}{3}$. Tak hingga banyak solusi, with one free parameter.

Third matrix, $R_2 \leftarrow R_2 - 2R_1$:

$$
\left[\begin{array}{cccc|c}
1 & 2 & 0 & 0 & 1 \\
0 & 0 & 0 & 0 & -2 \\
0 & 2 & 1 & 1 & 0
\end{array}\right].
$$

The second row reads $0 = -2$, so this spl is tidak konsisten.

This agrees with the printed conclusion: none of the three has exactly one solution. Two have infinitely many solutions and one is inconsistent.
