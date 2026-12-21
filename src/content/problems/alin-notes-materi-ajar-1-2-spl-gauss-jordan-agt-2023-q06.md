---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 6
question_label: "SPL dengan tak hingga banyak penyelesaian"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 26)"
rubric_files: []
has_diagram: false
---

## Problem

SPL dengan tak hingga banyak penyelesaian

Matriks augmented spl dalam bentuk ebt:

$$\left[\begin{array}{cccc|c} 1 & 0 & 0 & 8 & 2 \\ 0 & 1 & 0 & 3 & 0 \\ 0 & 0 & 1 & 2 & 4 \end{array}\right]$$

Latihan: sajikan dalam bentuk spl biasa.

## Hint

Give every column except the last one a name, then read each row as one equation.

## Solution

The rows are the equations

$$
\begin{aligned}
x_1 + 8x_4 &= 2 \\
x_2 + 3x_4 &= 0 \\
x_3 + 2x_4 &= 4
\end{aligned}
$$

Spl mempunyai takhingga banyak penyelesaian. Jika $x_4 = t$, maka

$$x_1 = 2 - 8t, \quad x_2 = -3t, \quad x_3 = 4 - 2t, \quad x_4 = t,$$

which is the penyelesaian umum. Jika diambil $t = 2$, maka

$$x_1 = -14, \quad x_2 = -6, \quad x_3 = 0, \quad x_4 = 2,$$

which is one penyelesaian khusus.

$x_1, x_2, x_3$ disebut parameter utama (their columns carry leading 1s), $x_4$ disebut parameter bebas (its column has no leading 1).
