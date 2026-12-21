---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 12
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 3: eliminasi Gauss-Jordan

Tentukan penyelesaian spl berikut ini dengan eliminasi Gauss-Jordan

$$
\begin{aligned}
x - 2y &= 4 \\
2x - 4y &= 5
\end{aligned}
$$

## Hint

Reduce the augmented matrix. If a row becomes $[0\ 0\ |\ c]$ with $c \ne 0$, no solution exists.

## Solution

The augmented matrix is

$$
\left[\begin{array}{cc|c}
1 & -2 & 4 \\
2 & -4 & 5
\end{array}\right].
$$

$R_2 \leftarrow R_2 - 2R_1$:

$$
\left[\begin{array}{cc|c}
1 & -2 & 4 \\
0 & 0 & -3
\end{array}\right].
$$

$R_2 \leftarrow (-\tfrac{1}{3})R_2$:

$$
\left[\begin{array}{cc|c}
1 & -2 & 4 \\
0 & 0 & 1
\end{array}\right].
$$

The second row reads $0x + 0y = 1$, which is impossible. Spl tidak konsisten, so it has no penyelesaian.

Equivalently, the coefficient matrix has rank 1 while the augmented matrix has rank 2.
