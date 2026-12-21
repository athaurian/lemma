---
id: "alin-slides-10-materi-ajar-3-2-determinan-2-aturan-cramer-januari-2023-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan 2 dan Aturan Cramer (Materi Ajar 3_2, Januari 2023)"
paper_slug: "alin-slides-10-materi-ajar-3-2-determinan-2-aturan-cramer-januari-2023-1"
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
verification_script: "pipeline/verify/alin-slides-10-materi-ajar-3-2-determinan-2-aturan-cramer-januari-2023-1-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/10_Materi Ajar 3_2 Determinan 2 Aturan Cramer Januari 2023 (1).pdf (p. 15-16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The worked example spans two slides; the determinants are printed on page 15 for A1 and A2 and on page 16 for A3 and A4."
---

## Problem

Contoh 7

Spl

$$\begin{aligned} a + b + 2c + d &= 7 \\ 2a - b - c - 2d &= -2 \\ a - b + 2c + d &= 5 \\ 2a + b + c + d &= 8 \end{aligned}$$

Spl dalam persamaan matriks:

$$A = \begin{pmatrix} 1 & 1 & 2 & 1 \\ 2 & -1 & -1 & -2 \\ 1 & -1 & 2 & 1 \\ 2 & 1 & 1 & 1 \end{pmatrix}, \qquad x = \begin{pmatrix} a \\ b \\ c \\ d \end{pmatrix}, \qquad b = \begin{pmatrix} 7 \\ -2 \\ 5 \\ 8 \end{pmatrix}$$

Tentukan $A_1$, $A_2$, $A_3$, $A_4$ dan hitung determinannya.

## Hint

Replace column $j$ of $A$ by $b$ to get $A_j$, compute each $4 \times 4$ determinant by cofactor expansion (the replaced column has no zeros, but other rows and columns do), then divide: $a = \det(A_1)/\det(A)$, and similarly for $b$, $c$ and $d$.

## Solution

The slide gives $\det(A) = -14$. Replacing one column at a time:

$$A_1 = \begin{pmatrix} 7 & 1 & 2 & 1 \\ -2 & -1 & -1 & -2 \\ 5 & -1 & 2 & 1 \\ 8 & 1 & 1 & 1 \end{pmatrix}, \qquad \det(A_1) = -28,$$

$$A_2 = \begin{pmatrix} 1 & 7 & 2 & 1 \\ 2 & -2 & -1 & -2 \\ 1 & 5 & 2 & 1 \\ 2 & 8 & 1 & 1 \end{pmatrix}, \qquad \det(A_2) = -14,$$

$$A_3 = \begin{pmatrix} 1 & 1 & 7 & 1 \\ 2 & -1 & -2 & -2 \\ 1 & -1 & 5 & 1 \\ 2 & 1 & 8 & 1 \end{pmatrix}, \qquad \det(A_3) = -14,$$

$$A_4 = \begin{pmatrix} 1 & 1 & 2 & 7 \\ 2 & -1 & -1 & -2 \\ 1 & -1 & 2 & 5 \\ 2 & 1 & 1 & 8 \end{pmatrix}, \qquad \det(A_4) = -28.$$

By Cramer's rule,

$$a = \frac{-28}{-14} = 2, \qquad b = \frac{-14}{-14} = 1, \qquad c = \frac{-14}{-14} = 1, \qquad d = \frac{-28}{-14} = 2.$$

Check: $2 + 1 + 2 + 2 = 7$, $4 - 1 - 1 - 4 = -2$, $2 - 1 + 2 + 2 = 5$, and $4 + 1 + 1 + 2 = 8$.
