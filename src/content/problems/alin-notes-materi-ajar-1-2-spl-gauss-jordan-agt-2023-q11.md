---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 11
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 2: eliminasi Gauss-Jordan

Selesaikan spl berikut dengan eliminasi Gauss-Jordan

$$
\begin{aligned}
x_1 + 2x_2 &= 66 \\
x_1 + x_2 &= 39 \\
2x_1 + 3x_2 &= 105 \\
2x_1 + x_2 &= 51
\end{aligned}
$$

## Hint

Write the augmented matrix and reduce it to ebt. More equations than unknowns is no obstruction: the extra rows simply have to agree.

## Solution

The augmented matrix is

$$
\left[\begin{array}{cc|c}
1 & 2 & 66 \\
1 & 1 & 39 \\
2 & 3 & 105 \\
2 & 1 & 51
\end{array}\right].
$$

$R_2 \leftarrow R_2 + (-1)R_1$, $R_3 \leftarrow R_3 + (-2)R_1$ and $R_4 \leftarrow R_4 + (-2)R_1$:

$$
\left[\begin{array}{cc|c}
1 & 2 & 66 \\
0 & -1 & -27 \\
0 & -1 & -27 \\
0 & -3 & -81
\end{array}\right].
$$

$R_2 \leftarrow (-1)R_2$:

$$
\left[\begin{array}{cc|c}
1 & 2 & 66 \\
0 & 1 & 27 \\
0 & -1 & -27 \\
0 & -3 & -81
\end{array}\right].
$$

$R_3 \leftarrow R_3 + R_2$ and $R_4 \leftarrow R_4 + 3R_2$:

$$
\left[\begin{array}{cc|c}
1 & 2 & 66 \\
0 & 1 & 27 \\
0 & 0 & 0 \\
0 & 0 & 0
\end{array}\right]
\quad\text{(bentuk eb)}.
$$

Finally $R_1 \leftarrow R_1 + (-2)R_2$:

$$
\left[\begin{array}{cc|c}
1 & 0 & 12 \\
0 & 1 & 27 \\
0 & 0 & 0 \\
0 & 0 & 0
\end{array}\right]
\quad\text{(bentuk ebt)}.
$$

The penyelesaian is $x_1 = 12$ and $x_2 = 27$. Check: $12 + 2(27) = 66$, $12 + 27 = 39$, $2(12) + 3(27) = 105$ and $2(12) + 27 = 51$.
