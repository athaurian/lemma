---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 17
question_label: "Determinan matriks elementer"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 53)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Determinan matriks elementer

Berikan $E_1$, $E_2$, $E_3$, hitung determinannya.

Dari $I$ dengan $\det(I) = 1$:

- $R_i \leftarrow R_i + kR_j$ menghasilkan $E_1$
- $R_i \leftarrow kR_i$ menghasilkan $E_2$
- $R_i \leftrightarrow R_j$ menghasilkan $E_3$

## Hint

Each $E$ is $I$ after one elementary row operation. Use how each operation changes a determinant: adding a multiple of a row leaves it unchanged, scaling a row by $k$ multiplies it by $k$, and swapping two rows changes its sign.

## Solution

- $\det(E_1) = 1$. Adding a multiple of one row to another does not change the determinant, and $\det(I) = 1$.
- $\det(E_2) = k$. Multiplying one row by $k$ multiplies the determinant by $k$, and $\det(I) = 1$.
- $\det(E_3) = -1$. Swapping two rows changes the sign, and $\det(I) = 1$.

For illustration in the $3 \times 3$ case, $E_1 = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ has determinant $1$, $E_2 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & k & 0 \\ 0 & 0 & 1 \end{pmatrix}$ has determinant $k$, and $E_3 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{pmatrix}$ has determinant $-1$. These agree with the slide's answers $1$, $k$, and $-1$.
