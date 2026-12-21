---
id: "alin-notes-materi-ajar-3-2-determinan-aturan-cramer-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.2 Determinan Aturan Cramer"
paper_slug: "alin-notes-materi-ajar-3-2-determinan-aturan-cramer-1"
question_number: 2
question_label: "Contoh 7"
points: null
language: "id"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-2-determinan-aturan-cramer-1-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_2 Determinan Aturan Cramer-1.pdf (p. 17-18)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 7

Spl

$$\begin{aligned} a + b + 2c + d &= 7 \\ 2a - b - c - 2d &= -2 \\ a - b + 2c + d &= 5 \\ 2a + b + c + d &= 8 \end{aligned}$$

Spl dalam persamaan matriks:

$$A = \begin{pmatrix} 1 & 1 & 2 & 1 \\ 2 & -1 & -1 & -2 \\ 1 & -1 & 2 & 1 \\ 2 & 1 & 1 & 1 \end{pmatrix}, \qquad x = \begin{pmatrix} a \\ b \\ c \\ d \end{pmatrix}, \qquad b = \begin{pmatrix} 7 \\ -2 \\ 5 \\ 8 \end{pmatrix}$$

Tentukan $A_1$, $A_2$, $A_3$, $A_4$ dan hitung determinannya.

## Hint

Replace column $j$ of $A$ by $b$ to get $A_j$, compute each $4 \times 4$ determinant by cofactor expansion, then divide: $a = \det(A_1)/\det(A)$, and similarly for $b$, $c$ and $d$.

## Solution

The slide gives $\det(A) = -14$. Replacing one column at a time:

$$A_1 = \begin{pmatrix} 7 & 1 & 2 & 1 \\ -2 & -1 & -1 & -2 \\ 5 & -1 & 2 & 1 \\ 8 & 1 & 1 & 1 \end{pmatrix}, \qquad \det(A_1) = -28,$$

$$A_2 = \begin{pmatrix} 1 & 7 & 2 & 1 \\ 2 & -2 & -1 & -2 \\ 1 & 5 & 2 & 1 \\ 2 & 8 & 1 & 1 \end{pmatrix}, \qquad \det(A_2) = -14,$$

$$A_3 = \begin{pmatrix} 1 & 1 & 7 & 1 \\ 2 & -1 & -2 & -2 \\ 1 & -1 & 5 & 1 \\ 2 & 1 & 8 & 1 \end{pmatrix}, \qquad \det(A_3) = -14,$$

$$A_4 = \begin{pmatrix} 1 & 1 & 2 & 7 \\ 2 & -1 & -1 & -2 \\ 1 & -1 & 2 & 5 \\ 2 & 1 & 1 & 8 \end{pmatrix}, \qquad \det(A_4) = -28.$$

By Cramer's rule,

$$a = \frac{-28}{-14} = 2, \qquad b = \frac{-14}{-14} = 1, \qquad c = \frac{-14}{-14} = 1, \qquad d = \frac{-28}{-14} = 2.$$

Check: $2 + 1 + 2 + 2 = 7$, $4 - 1 - 1 - 4 = -2$, $2 - 1 + 2 + 2 = 5$, and $4 + 1 + 1 + 2 = 8$.
