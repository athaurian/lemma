---
id: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Operasi Matriks (Materi Ajar 2_1, Jan 2023)"
paper_slug: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3"
question_number: 7
question_label: "Contoh 10: AB dan BA"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/05_Materi Ajar 2-1_Operasi Matriks Januari 2023 (3).pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Contoh 10:

$$A = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 2 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 2 & 1 \\ 3 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$$

Diberikan matriks $A$ dan $B$. Tentukan $AB$ dan $BA$.

## Hint

Write down the order of each factor first. A product is defined only when the number of columns of the left factor equals the number of rows of the right factor.

## Solution

$A$ is $2 \times 3$ and $B$ is $3 \times 3$, so $AB$ is defined and is $2 \times 3$:

$$AB = \begin{pmatrix} 1 \cdot 1 + 0 \cdot 3 + 0 \cdot 0 & 1 \cdot 2 + 0 \cdot 1 + 0 \cdot 0 & 1 \cdot 1 + 0 \cdot 2 + 0 \cdot 1 \\ 2 \cdot 1 + 1 \cdot 3 + 2 \cdot 0 & 2 \cdot 2 + 1 \cdot 1 + 2 \cdot 0 & 2 \cdot 1 + 1 \cdot 2 + 2 \cdot 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 & 1 \\ 5 & 5 & 6 \end{pmatrix}$$

$BA$ is not defined: $B$ has $3$ columns while $A$ has $2$ rows.
