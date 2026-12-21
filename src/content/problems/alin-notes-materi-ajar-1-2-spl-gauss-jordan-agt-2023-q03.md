---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 3
question_label: "Contoh: Operasi baris elementer"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 15)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints \"Diperikan spl\" (typo for \"Diberikan spl\"). Kept verbatim."
---

## Problem

Contoh: Operasi baris elementer

Diperikan spl

$$
\begin{aligned}
x_1 + x_2 + x_3 &= 10 \\
x_1 + x_3 &= 5 \\
2x_1 + x_2 + 3x_3 &= 15
\end{aligned}
$$

1. $R_1 \leftarrow 10R_1$
2. $R_1 \leftrightarrow R_3$
3. $R_1 \leftarrow R_1 + 2R_2$

## Hint

Each operation is applied to the original system on its own. Work on the augmented matrix, where an operation on an equation becomes an operation on its row.

## Solution

The augmented matrix of the given spl is

$$
\left[\begin{array}{ccc|c}
1 & 1 & 1 & 10 \\
1 & 0 & 1 & 5 \\
2 & 1 & 3 & 15
\end{array}\right].
$$

1. $R_1 \leftarrow 10R_1$ multiplies the first equation by 10:

$$
\begin{aligned}
10x_1 + 10x_2 + 10x_3 &= 100 \\
x_1 + x_3 &= 5 \\
2x_1 + x_2 + 3x_3 &= 15
\end{aligned}
\qquad
\left[\begin{array}{ccc|c}
10 & 10 & 10 & 100 \\
1 & 0 & 1 & 5 \\
2 & 1 & 3 & 15
\end{array}\right]
$$

2. $R_1 \leftrightarrow R_3$ swaps the first and third equations:

$$
\begin{aligned}
2x_1 + x_2 + 3x_3 &= 15 \\
x_1 + x_3 &= 5 \\
x_1 + x_2 + x_3 &= 10
\end{aligned}
\qquad
\left[\begin{array}{ccc|c}
2 & 1 & 3 & 15 \\
1 & 0 & 1 & 5 \\
1 & 1 & 1 & 10
\end{array}\right]
$$

3. $R_1 \leftarrow R_1 + 2R_2$ replaces the first equation by itself plus twice the second:

$$
\begin{aligned}
3x_1 + x_2 + 3x_3 &= 20 \\
x_1 + x_3 &= 5 \\
2x_1 + x_2 + 3x_3 &= 15
\end{aligned}
\qquad
\left[\begin{array}{ccc|c}
3 & 1 & 3 & 20 \\
1 & 0 & 1 & 5 \\
2 & 1 & 3 & 15
\end{array}\right]
$$

Each of the three operations produces a system equivalent to the original one, so all of them keep the same solution set.
