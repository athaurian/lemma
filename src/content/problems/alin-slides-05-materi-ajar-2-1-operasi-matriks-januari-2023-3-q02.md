---
id: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Operasi Matriks (Materi Ajar 2_1, Jan 2023)"
paper_slug: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3"
question_number: 2
question_label: "Latihan 1: C + D, D + C, K + L, L + K"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/05_Materi Ajar 2-1_Operasi Matriks Januari 2023 (3).pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The sums are checked with SymPy, but the general commutativity proof is the main answer, so the entry is self-derived."
---

## Problem

Latihan 1

Isilah titik-titik di bawah ini.

$$C = \begin{pmatrix} 5 & 6 & 1 \\ 7 & 2 & 3 \end{pmatrix}, \qquad D = \begin{pmatrix} 25 & 30 & 5 \\ 35 & 10 & 15 \end{pmatrix}$$

$$K = \begin{pmatrix} 1 & 4 & -9 \\ 3 & 7 & 0 \\ 5 & 9 & -13 \end{pmatrix}, \qquad L = \begin{pmatrix} 7 & 3 & 1 \\ -2 & 4 & -5 \\ 9 & -4 & 3 \end{pmatrix}$$

$$\begin{aligned} C + D &= \ldots \\ D + C &= \ldots \\ K + L &= \ldots \\ L + K &= \ldots \end{aligned}$$

Apakah jumlahan matriks bersifat komutatif?

Jika komutatif, buktikan secara umum (bukti dengan contoh tidak cukup).

## Hint

Add corresponding entries. For the proof, write $(A + B)_{ij}$ and $(B + A)_{ij}$ with the definition of matrix addition, then use commutativity of addition in the real numbers.

## Solution

$$C + D = D + C = \begin{pmatrix} 5 + 25 & 6 + 30 & 1 + 5 \\ 7 + 35 & 2 + 10 & 3 + 15 \end{pmatrix} = \begin{pmatrix} 30 & 36 & 6 \\ 42 & 12 & 18 \end{pmatrix}$$

$$K + L = L + K = \begin{pmatrix} 1 + 7 & 4 + 3 & -9 + 1 \\ 3 - 2 & 7 + 4 & 0 - 5 \\ 5 + 9 & 9 - 4 & -13 + 3 \end{pmatrix} = \begin{pmatrix} 8 & 7 & -8 \\ 1 & 11 & -5 \\ 14 & 5 & -10 \end{pmatrix}$$

Yes, matrix addition is commutative. Let $A$ and $B$ be any two matrices of the same order $m \times n$. By the definition of matrix addition, for every row $i$ and column $j$,

$$(A + B)_{ij} = a_{ij} + b_{ij} = b_{ij} + a_{ij} = (B + A)_{ij},$$

where the middle equality is the commutativity of addition of real numbers. Two matrices of the same order are equal exactly when all corresponding entries are equal, so $A + B = B + A$. The computed sums above illustrate the identity, but they cannot replace this general argument.
