---
id: "alin-notes-materi-ajar-5-2a-deplin-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 4
question_label: "Apakah himpunan berikut ini bebas linier?"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2a-deplin-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah himpunan berikut ini bebas linier?

$S = \{v_1, v_2, v_3, v_4\}$

$v_1 = 1$

$v_2 = 1 + x$

$v_3 = x^2$

$v_4 = x^3$

$T = \{1 + 2x, 2, 8x\}$

## Hint

Write each polynomial in coordinates relative to $\{1, x, x^2, x^3\}$ and ask how many vectors the space can hold independently.

## Solution

Use the standard monomial basis and write each polynomial as a coordinate vector.

For $S$ in $P_3$ (dimension 4),
$$v_1 = (1,0,0,0), \quad v_2 = (1,1,0,0), \quad v_3 = (0,0,1,0), \quad v_4 = (0,0,0,1).$$
The coordinate matrix is triangular with diagonal entries $1, 1, 1, 1$, so its determinant is $1 \neq 0$. Therefore $S$ is **bebas linier** (independent).

For $T$ in $P_1$ (dimension 2), the coordinates are $1 + 2x = (1, 2)$, $2 = (2, 0)$, $8x = (0, 8)$. Three vectors in a 2-dimensional space are always dependent. In fact
$$8x = 4(1 + 2x) - 2 \cdot 2,$$
so $T$ is **bergantung linear** (dependent).

The annotated slide marks $S$ as bebas and $T$ as bergantung, which agrees with the computation.
