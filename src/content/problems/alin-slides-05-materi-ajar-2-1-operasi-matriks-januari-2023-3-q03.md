---
id: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Operasi Matriks (Materi Ajar 2_1, Jan 2023)"
paper_slug: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3"
question_number: 3
question_label: "Latihan 1 (lanjutan): C + D, C + E, A + B"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/05_Materi Ajar 2-1_Operasi Matriks Januari 2023 (3).pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 1 (lanjutan)

$$A = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$$

$$C = \begin{pmatrix} 3 & -8 & 0 \\ 4 & 7 & 2 \\ -1 & 8 & 4 \end{pmatrix}, \qquad D = \begin{pmatrix} 3 & 7 & 2 \\ 5 & 2 & 6 \\ -1 & 8 & 4 \end{pmatrix}, \qquad E = \begin{pmatrix} 2 & 7 & 2 \\ 5 & 2 & 6 \end{pmatrix}$$

1. $C + D = \ldots$
2. $C + E = \ldots$
3. $A + B = \ldots$

Dua matriks dapat dijumlahkan jika ordonya sama.

## Hint

Check the order of each pair first. Only matrices with the same number of rows and columns can be added.

## Solution

**1.** $C$ and $D$ are both $3 \times 3$:

$$C + D = \begin{pmatrix} 3 + 3 & -8 + 7 & 0 + 2 \\ 4 + 5 & 7 + 2 & 2 + 6 \\ -1 + (-1) & 8 + 8 & 4 + 4 \end{pmatrix} = \begin{pmatrix} 6 & -1 & 2 \\ 9 & 9 & 8 \\ -2 & 16 & 8 \end{pmatrix}$$

**2.** $C + E$ is not defined: $C$ is $3 \times 3$ while $E$ is $2 \times 3$.

**3.** $A$ and $B$ are both the $2 \times 3$ zero matrix, so

$$A + B = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$$
