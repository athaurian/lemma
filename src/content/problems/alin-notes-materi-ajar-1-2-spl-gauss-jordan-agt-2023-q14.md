---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 14
question_label: "Spl homogen dengan tak hingga banyak penyelesaian"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 56)"
rubric_files: []
has_diagram: false
---

## Problem

Spl homogen dengan tak hingga banyak penyelesaian

Diberikan spl homogen berikut:

$$
\begin{aligned}
x + y - 3z &= 0 \\
2x + y - 4z &= 0 \\
4x + 2y - 8z &= 0
\end{aligned}
$$

Matriks augmentednya berbentuk:

$$
\left[\begin{array}{ccc|c}
1 & 1 & -3 & 0 \\
2 & 1 & -4 & 0 \\
4 & 2 & -8 & 0
\end{array}\right]
$$

## Hint

A homogeneous spl always has the trivial solution, so it can never be inconsistent. Reduce the augmented matrix and count the free parameters.

## Solution

$R_2 \leftarrow R_2 - 2R_1$ and $R_3 \leftarrow R_3 - 4R_1$:

$$
\left[\begin{array}{ccc|c}
1 & 1 & -3 & 0 \\
0 & -1 & 2 & 0 \\
0 & -2 & 4 & 0
\end{array}\right].
$$

$R_3 \leftarrow R_3 - 2R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 1 & -3 & 0 \\
0 & -1 & 2 & 0 \\
0 & 0 & 0 & 0
\end{array}\right].
$$

$R_2 \leftarrow (-1)R_2$ and then $R_1 \leftarrow R_1 - R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & -1 & 0 \\
0 & 1 & -2 & 0 \\
0 & 0 & 0 & 0
\end{array}\right].
$$

Penyelesaian: the rows give $x_1 - x_3 = 0$ and $x_2 - 2x_3 = 0$. Taking $x_3 = a$:

$$x_1 = a, \quad x_2 = 2a, \quad x_3 = a.$$

Parameter utama: $x_1$ dan $x_2$ (pivot columns). Parameter bebas: $x_3$ (no leading 1).

Sistem persamaan linier homogen mempunyai penyelesaian nontrivial bila dan hanya bila mempunyai paling sedikit satu parameter bebas. Here the solution is nontrivial for every $a \ne 0$, and the trivial solution corresponds to $a = 0$.
