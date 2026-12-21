---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 18
question_label: "Determinan matriks elementer"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 54)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Determinan matriks elementer

Diberikan $A_1$, $A_2$, $A_3$, hitung determinannya.

$$I = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad \det(I) = 1$$

$$A_1 = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad A_2 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \frac12 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad A_3 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{pmatrix}$$

Masing-masing $A_i$ diperoleh dari $I$ dengan satu operasi baris elementer: $R_1 \leftarrow R_1 + R_2$ menghasilkan $A_1$, $R_2 \leftarrow \frac12 R_2$ menghasilkan $A_2$, dan $R_1 \leftrightarrow R_3$ menghasilkan $A_3$.

## Hint

Use how each elementary row operation changes a determinant: row addition leaves it unchanged, scaling by $k$ multiplies it by $k$, and a swap changes its sign. Start from $\det(I) = 1$.

## Solution

- $A_1$ comes from $I$ by $R_1 \leftarrow R_1 + R_2$: row addition leaves the determinant unchanged, so $\det(A_1) = 1$.
- $A_2$ comes from $I$ by $R_2 \leftarrow \frac12 R_2$: scaling a row by $\frac12$ halves the determinant, so $\det(A_2) = \frac12$.
- $A_3$ comes from $I$ by $R_1 \leftrightarrow R_3$: a row swap changes the sign, so $\det(A_3) = -1$.

These agree with the values printed on the slide: $\det(A_1) = 1$, $\det(A_2) = 1/2$, $\det(A_3) = -1$.
