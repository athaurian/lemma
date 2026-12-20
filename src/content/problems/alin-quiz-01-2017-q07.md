---
id: "alin-quiz-01-2017-q07"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-01-2017-kelas-ac"
question_number: 7
question_label: "II.1"
points: 3
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas A_C.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas A_C.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Kamis 12 Oktober 2017)."
---

## Problem

Jawablah dengan Benar/Salah pernyataan di bawah ini, serta berikan alasannya!

1. [3] Penjumlahan dua matriks elementer pasti akan menghasilkan matriks elementer.

## Hint

An elementary matrix is the identity after a single row operation. Try to build a sum that cannot come from one row operation.

## Solution

The statement is **Salah** (false). Take

$$A = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} \quad \text{and} \quad B = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}.$$

$A$ comes from $I$ by $R_1 \leftarrow 2R_1$, and $B$ comes from $I$ by swapping $R_2$ and $R_3$, so both are elementary. Their sum,

$$A + B = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 1 \end{bmatrix},$$

has two equal rows hence determinant $0$. Every elementary matrix is invertible, so the sum is not elementary.

## Rubric Notes

Official answer (verbatim from the rubric): Salah.

Official reason (verbatim, math in KaTeX): Contohnya $A = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ dan $B = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$ adalah matriks elementer. Maka, $A + B = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 1 \end{bmatrix}$, bukan merupakan matriks elementer.

Point weight printed in the source: [3]. Re-checked with SymPy: the sum is as printed and $\det(A+B) = 0$.
