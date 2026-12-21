---
id: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.1 Operasi Aritmetika Matriks"
paper_slug: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_1 Operasi Aritmetika Matriks.pdf (p. 18)"
rubric_files: []
has_diagram: false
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

Add corresponding entries. For the proof, write both sides entry by entry with the definition of matrix addition, then use commutativity of addition in the real numbers.

## Solution

$$C + D = D + C = \begin{pmatrix} 5 + 25 & 6 + 30 & 1 + 5 \\ 7 + 35 & 2 + 10 & 3 + 15 \end{pmatrix} = \begin{pmatrix} 30 & 36 & 6 \\ 42 & 12 & 18 \end{pmatrix}$$

$$K + L = L + K = \begin{pmatrix} 1 + 7 & 4 + 3 & -9 + 1 \\ 3 - 2 & 7 + 4 & 0 - 5 \\ 5 + 9 & 9 - 4 & -13 + 3 \end{pmatrix} = \begin{pmatrix} 8 & 7 & -8 \\ 1 & 11 & -5 \\ 14 & 5 & -10 \end{pmatrix}$$

Yes, matrix addition is commutative. Let $A$ and $B$ be any two matrices of the same order $m \times n$. By the definition of addition, for every row $i$ and column $j$:

$$(A + B)_{ij} = a_{ij} + b_{ij} = b_{ij} + a_{ij} = (B + A)_{ij}$$

The middle equality is the commutativity of addition in the real numbers. Two matrices of the same order are equal when all corresponding entries are equal, so $A + B = B + A$. The example above illustrates the identity, but it cannot replace this general argument.
