---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 6
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 18)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The slide prints C12 = -5 and C13 = -4, which are the cofactors of the Latihan 2 matrix, not of this one. The correct values here are C12 = -20 and C13 = 8, while the printed determinant 30 is correct."
---

## Problem

Contoh 3:

$$A = \begin{pmatrix} 3 & 0 & 0 \\ 4 & 2 & 0 \\ 4 & 4 & 5 \end{pmatrix}$$

Ada sebanyak 9 (= 3x3) kofaktor. Tentukan kesembilan kofaktor tersebut, lalu hitung $\det(A)$ dengan ekspansi baris ketiga dan dengan ekspansi kolom ketiga.

## Hint

Compute the cofactors from the checkerboard pattern, then expand: $\det(A) = a_{31}C_{31} + a_{32}C_{32} + a_{33}C_{33}$ for the third row and $\det(A) = a_{13}C_{13} + a_{23}C_{23} + a_{33}C_{33}$ for the third column.

## Solution

The nine cofactors are

$$\begin{pmatrix} C_{11} & C_{12} & C_{13} \\ C_{21} & C_{22} & C_{23} \\ C_{31} & C_{32} & C_{33} \end{pmatrix} = \begin{pmatrix} 10 & -20 & 8 \\ 0 & 15 & -12 \\ 0 & 0 & 6 \end{pmatrix},$$

for example $C_{11} = \det\begin{pmatrix} 2 & 0 \\ 4 & 5 \end{pmatrix} = 10$, $C_{12} = -\det\begin{pmatrix} 4 & 0 \\ 4 & 5 \end{pmatrix} = -20$, $C_{13} = \det\begin{pmatrix} 4 & 2 \\ 4 & 4 \end{pmatrix} = 8$, and $C_{33} = \det\begin{pmatrix} 3 & 0 \\ 4 & 2 \end{pmatrix} = 6$.

Expansion along the third row:
$$\det(A) = a_{31}C_{31} + a_{32}C_{32} + a_{33}C_{33} = 4 \cdot 0 + 4 \cdot 0 + 5 \cdot 6 = 30.$$

Expansion along the third column:
$$\det(A) = a_{13}C_{13} + a_{23}C_{23} + a_{33}C_{33} = 0 \cdot 8 + 0 \cdot (-12) + 5 \cdot 6 = 30.$$

[Verification Note: The slide prints $C_{12} = -5$ and $C_{13} = -4$. Those are the cofactors of the Latihan 2 matrix $\begin{pmatrix} 3 & 0 & 0 \\ 1 & 2 & 0 \\ 4 & 4 & 5 \end{pmatrix}$, where $C_{12} = -\det\begin{pmatrix} 1 & 0 \\ 4 & 5 \end{pmatrix} = -5$ and $C_{13} = \det\begin{pmatrix} 1 & 2 \\ 4 & 4 \end{pmatrix} = -4$. For the matrix of this example the correct values are $C_{12} = -20$ and $C_{13} = 8$. The printed determinant $30$ is correct either way, because the entries $a_{13}$ and $a_{23}$ are zero.]
