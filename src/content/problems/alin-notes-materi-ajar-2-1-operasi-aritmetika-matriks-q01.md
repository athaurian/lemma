---
id: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.1 Operasi Aritmetika Matriks"
paper_slug: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks"
question_number: 1
question_label: "Contoh 8: jumlahan dan pengurangan matriks"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_1 Operasi Aritmetika Matriks.pdf (p. 17)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slide 17 prints A + B = [[11, 23], [2, -1]], but the correct sum is [[12, 23], [2, 1]]."
  - "Slide 17 expands the second column as 22 + 2 and 22 - 2, while the (1,2) entry of B is 1."
---

## Problem

Contoh 8:

$$A = \begin{pmatrix} 10 & 22 \\ 1 & -1 \end{pmatrix}, \qquad B = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$$

$$A + B = \begin{pmatrix} 10 + 2 & 22 + 2 \\ 1 + 1 & -1 + 2 \end{pmatrix} = \begin{pmatrix} 11 & 23 \\ 2 & -1 \end{pmatrix}$$

$$A - B = \begin{pmatrix} 10 - 2 & 22 - 2 \\ 1 - 1 & -1 - 2 \end{pmatrix} = \begin{pmatrix} 8 & 21 \\ 0 & -3 \end{pmatrix}$$

## Hint

Add or subtract corresponding entries. Both matrices are $2 \times 2$, so both operations are defined.

## Solution

Entry by entry, using the (1,2) entry of $B$, which is $1$:

$$A + B = \begin{pmatrix} 10 + 2 & 22 + 1 \\ 1 + 1 & -1 + 2 \end{pmatrix} = \begin{pmatrix} 12 & 23 \\ 2 & 1 \end{pmatrix}$$

$$A - B = \begin{pmatrix} 10 - 2 & 22 - 1 \\ 1 - 1 & -1 - 2 \end{pmatrix} = \begin{pmatrix} 8 & 21 \\ 0 & -3 \end{pmatrix}$$

The printed subtraction matches the correct value. The printed sum does not: $10 + 2 = 12$, not $11$, and $-1 + 2 = 1$, not $-1$. The expansion on the slide also shows $22 + 2$ and $22 - 2$, but the corresponding entry of $B$ is $1$, so the correct expansions are $22 + 1$ and $22 - 1$.
