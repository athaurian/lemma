---
id: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.1 Operasi Aritmetika Matriks"
paper_slug: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks"
question_number: 8
question_label: "Latihan 3: AB dan BA"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_1 Operasi Aritmetika Matriks.pdf (p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 3

Hitunglah $AB$ dan $BA$.

$$A = \begin{pmatrix} 2 & 3 & 4 & 5 \\ 8 & -7 & 9 & -4 \\ 1 & -5 & 7 & -8 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 2 \\ 7 & -6 \\ 4 & 9 \\ 11 & 3 \end{pmatrix}$$

## Hint

$A$ is $3 \times 4$ and $B$ is $4 \times 2$. Check the inner dimensions for each product separately.

## Solution

For $AB$ the inner dimensions agree ($4$ and $4$), so $AB$ is $3 \times 2$:

$$AB = \begin{pmatrix} 2 \cdot 1 + 3 \cdot 7 + 4 \cdot 4 + 5 \cdot 11 & 2 \cdot 2 + 3 \cdot (-6) + 4 \cdot 9 + 5 \cdot 3 \\ 8 \cdot 1 + (-7) \cdot 7 + 9 \cdot 4 + (-4) \cdot 11 & 8 \cdot 2 + (-7) \cdot (-6) + 9 \cdot 9 + (-4) \cdot 3 \\ 1 \cdot 1 + (-5) \cdot 7 + 7 \cdot 4 + (-8) \cdot 11 & 1 \cdot 2 + (-5) \cdot (-6) + 7 \cdot 9 + (-8) \cdot 3 \end{pmatrix}$$

$$AB = \begin{pmatrix} 94 & 37 \\ -49 & 127 \\ -94 & 71 \end{pmatrix}$$

For $BA$, $B$ has $2$ columns and $A$ has $3$ rows, so the inner dimensions do not agree and $BA$ is not defined. The slide states this in its answer box.
