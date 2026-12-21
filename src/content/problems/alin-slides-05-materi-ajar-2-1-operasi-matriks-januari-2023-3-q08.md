---
id: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Operasi Matriks (Materi Ajar 2_1, Jan 2023)"
paper_slug: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3"
question_number: 8
question_label: "Latihan 3: AB dan BA"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/05_Materi Ajar 2-1_Operasi Matriks Januari 2023 (3).pdf (p. 24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 3

Hitunglah $AB$ dan $BA$

$$A = \begin{pmatrix} 2 & 3 & 4 & 5 \\ 8 & -7 & 9 & -4 \\ 1 & -5 & 7 & -8 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 2 \\ 7 & -6 \\ 4 & 9 \\ 11 & 3 \end{pmatrix}$$

## Hint

$A$ is $3 \times 4$ and $B$ is $4 \times 2$. Check the inner dimensions for each product before multiplying.

## Solution

$AB$ is defined since $A$ has $4$ columns and $B$ has $4$ rows, and the result is $3 \times 2$:

$$AB = \begin{pmatrix} 2 \cdot 1 + 3 \cdot 7 + 4 \cdot 4 + 5 \cdot 11 & 2 \cdot 2 + 3 \cdot (-6) + 4 \cdot 9 + 5 \cdot 3 \\ 8 \cdot 1 + (-7) \cdot 7 + 9 \cdot 4 + (-4) \cdot 11 & 8 \cdot 2 + (-7) \cdot (-6) + 9 \cdot 9 + (-4) \cdot 3 \\ 1 \cdot 1 + (-5) \cdot 7 + 7 \cdot 4 + (-8) \cdot 11 & 1 \cdot 2 + (-5) \cdot (-6) + 7 \cdot 9 + (-8) \cdot 3 \end{pmatrix} = \begin{pmatrix} 94 & 37 \\ -49 & 127 \\ -94 & 71 \end{pmatrix}$$

$BA$ is not defined: $B$ has $2$ columns while $A$ has $3$ rows.
