---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 13
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 40)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 3: menghitung determinan matriks sederhana

Hitunglah determinan matriks berikut:

- Matriks diagonal: $D = \begin{pmatrix} 9 & 0 & 0 \\ 0 & 7 & 0 \\ 0 & 0 & 8 \end{pmatrix}$
- Matriks segitiga: $S = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 2 & -4 \\ 0 & 0 & 5 \end{pmatrix}$
- Matriks dengan baris nol: $B = \begin{pmatrix} 1 & 6 & 7 \\ -9 & 7 & 2 \\ 0 & 0 & 0 \end{pmatrix}$
- Matriks dengan kolom nol: $K = \begin{pmatrix} 0 & 2 & 3 \\ 0 & 1 & -4 \\ 0 & -9 & 1 \end{pmatrix}$
- Matriks dengan dua baris sama: $M = \begin{pmatrix} 4 & 1 & -4 \\ 4 & 1 & -4 \\ 0 & -9 & 1 \end{pmatrix}$

## Hint

For diagonal and triangular matrices the determinant is the product of the diagonal entries. A zero row or column, or two identical rows, makes the determinant zero.

## Solution

- $\det(D) = 9 \cdot 7 \cdot 8 = 504$, the product of the diagonal entries.
- $\det(S) = 1 \cdot 2 \cdot 5 = 10$, because $S$ is triangular and its determinant is the product of the diagonal entries.
- $\det(B) = 0$, because row 3 is a zero row.
- $\det(K) = 0$, because column 1 is a zero column.
- $\det(M) = 0$, because rows 1 and 2 are identical.

These agree with the values printed on the slide: 504, 10, 0, 0 and 0.
