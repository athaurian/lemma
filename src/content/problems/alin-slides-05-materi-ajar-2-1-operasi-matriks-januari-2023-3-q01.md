---
id: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Operasi Matriks (Materi Ajar 2_1, Jan 2023)"
paper_slug: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3"
question_number: 1
question_label: "Contoh 8: jumlahan dan pengurangan matriks"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/05_Materi Ajar 2-1_Operasi Matriks Januari 2023 (3).pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Slide 16 prints A + B = [[11, 23], [2, -1]], but the correct sum is [[12, 23], [2, 1]]."
  - "Slide 16 expands the second column as 22 + 2 and 22 - 2, while the (1,2) entry of B is 1."
---

## Problem

Contoh 8:

$$A = \begin{pmatrix} 10 & 22 \\ 1 & -1 \end{pmatrix}, \qquad B = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$$

$$A + B = \begin{pmatrix} 10 + 2 & 22 + 2 \\ 1 + 1 & -1 + 2 \end{pmatrix} = \begin{pmatrix} 11 & 23 \\ 2 & -1 \end{pmatrix}$$

$$A - B = \begin{pmatrix} 10 - 2 & 22 - 2 \\ 1 - 1 & -1 - 2 \end{pmatrix} = \begin{pmatrix} 8 & 21 \\ 0 & -3 \end{pmatrix}$$

## Hint

Add or subtract corresponding entries. Both matrices are $2 \times 2$, and the $(1,2)$ entry of $B$ is $1$, so compare every expansion with the matrices.

## Solution

Entry by entry, using $B = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$:

$$A + B = \begin{pmatrix} 10 + 2 & 22 + 1 \\ 1 + 1 & -1 + 2 \end{pmatrix} = \begin{pmatrix} 12 & 23 \\ 2 & 1 \end{pmatrix}$$

$$A - B = \begin{pmatrix} 10 - 2 & 22 - 1 \\ 1 - 1 & -1 - 2 \end{pmatrix} = \begin{pmatrix} 8 & 21 \\ 0 & -3 \end{pmatrix}$$

The printed subtraction result is correct, but its expansion shows $22 - 2$ where the $(1,2)$ entry of $B$ is $1$, so it should read $22 - 1$. The printed sum is wrong in two entries: $10 + 2 = 12$, not $11$, and $-1 + 2 = 1$, not $-1$.
