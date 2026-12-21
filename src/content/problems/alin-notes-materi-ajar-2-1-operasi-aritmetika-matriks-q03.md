---
id: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.1 Operasi Aritmetika Matriks"
paper_slug: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks"
question_number: 3
question_label: "Latihan 1 (lanjutan): C + D, C + E, A + B"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_1 Operasi Aritmetika Matriks.pdf (p. 19)"
rubric_files: []
has_diagram: false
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

Check the order of each pair before adding. Addition is defined only when both matrices have the same number of rows and columns.

## Solution

1. $C$ and $D$ are both $3 \times 3$.

$$C + D = \begin{pmatrix} 3 + 3 & -8 + 7 & 0 + 2 \\ 4 + 5 & 7 + 2 & 2 + 6 \\ -1 - 1 & 8 + 8 & 4 + 4 \end{pmatrix} = \begin{pmatrix} 6 & -1 & 2 \\ 9 & 9 & 8 \\ -2 & 16 & 8 \end{pmatrix}$$

2. $C + E$ is not defined. $C$ is $3 \times 3$ while $E$ is $2 \times 3$, so the orders differ.

3. $A$ and $B$ are both the $2 \times 3$ zero matrix:

$$A + B = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$$
