---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 17
question_label: "Determinan matriks elementer"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 58)"
rubric_files: []
has_diagram: false
---

## Problem

Determinan matriks elementer

Berikan $E_1$, $E_2$, $E_3$, hitung determinannya.

Dari $I$ dengan $\det(I)=1$:

- $R_i \leftarrow R_i + kR_j$ menghasilkan $E_1$
- $R_i \leftarrow kR_i$ menghasilkan $E_2$
- $R_i \leftrightarrow R_j$ menghasilkan $E_3$

## Hint

Each $E_l$ differs from $I$ in one place. Read the determinant from the shape of the matrix: triangular, diagonal, or a row swap.

## Solution

- $E_1$ equals $I$ with the extra entry $k$ in position $(i,j)$, $i\neq j$. If $i<j$ it is upper triangular, if $i>j$ lower triangular, and in both cases all diagonal entries are $1$. Hence $\det(E_1)=1$.
- $E_2$ is diagonal with $k$ in position $i$ and $1$ elsewhere, so $\det(E_2)=1\cdots1\cdot k\cdot1\cdots1=k$.
- $E_3$ is $I$ with rows $i$ and $j$ swapped. One row swap changes the sign of the determinant, so $\det(E_3)=-\det(I)=-1$.

