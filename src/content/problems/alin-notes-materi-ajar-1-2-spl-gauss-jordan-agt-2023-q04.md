---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 4
question_label: "Spl yang mudah dilihat solusinya"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

Perhatikan ketiga spl dalam bentuk matriks diperbesar berikut:

1.
$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 8 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

2.
$$\left[\begin{array}{cc|c} 1 & 0 & 5 \\ 0 & 1 & 7 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array}\right]$$

3.
$$\left[\begin{array}{cccc|c} 1 & 0 & 0 & 8 & 2 \\ 0 & 1 & 0 & 3 & 0 \\ 0 & 0 & 1 & 2 & 4 \end{array}\right]$$

Bagaimana penyelesaian SPL 1, 2 dan 3?

Bagaimana karakteristik bentuk matriks-matriks diperbesar di atas?

## Hint

The coefficient part is already in reduced row echelon form, so every row can be read directly as an equation. A column without a leading 1 belongs to a free parameter.

## Solution

SPL 1 has three unknowns, and the rows already read $x_1 = 8$, $x_2 = 3$, $x_3 = 2$. It has exactly one solution.

SPL 2 has two unknowns $x_1, x_2$ and four rows: $x_1 = 5$ and $x_2 = 7$, while the two zero rows say $0 = 0$, which adds no condition. It has exactly one solution too.

SPL 3 has four unknowns. The leading 1s stand in columns 1, 2 and 3, so $x_1, x_2, x_3$ are the basic (utama) parameters and $x_4$ is free (bebas). Reading the rows:

$$x_1 + 8x_4 = 2, \quad x_2 + 3x_4 = 0, \quad x_3 + 2x_4 = 4.$$

With $x_4 = t$: $x_1 = 2 - 8t$, $x_2 = -3t$, $x_3 = 4 - 2t$, $x_4 = t$. It has infinitely many solutions.

Karakteristik of the three augmented matrices:

1. The first nonzero entry of every nonzero row is 1 (satu utama).
2. Each leading 1 lies to the right of the leading 1 of the row above it.
3. Zero rows, where they exist, are at the bottom.
4. In every column containing a leading 1, all other entries are 0.

All three matrices satisfy the four conditions, so they are already in reduced row echelon form (EBT) and their solutions can be read off directly.
