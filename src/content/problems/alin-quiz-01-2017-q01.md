---
id: "alin-quiz-01-2017-q01"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-01-2017-kelas-ac"
question_number: 1
question_label: "I.1"
points: 2
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "[[1/k, 0, 0], [0, 1, 0], [0, 0, 1]]"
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

1. [2] Inverse dari matriks $\begin{bmatrix} k & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ (k adalah bilangan riil bukan nol) adalah [Blank].

## Hint

A diagonal matrix is inverted entry by entry on its diagonal, provided no diagonal entry is zero.

## Solution

Let $D = \begin{bmatrix} k & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ with $k \neq 0$. A diagonal matrix has a diagonal inverse:

$$D^{-1} = \begin{bmatrix} 1/k & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix},$$

because multiplying the two matrices gives the identity $I_3$. The condition $k \neq 0$ is exactly what makes $1/k$ defined. If $k = 0$ the matrix would have a zero row and would not be invertible.

## Rubric Notes

Official answer (verbatim from the rubric, math in KaTeX):

$$\begin{bmatrix} 1/k & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

Point weight printed in the source: [2]. Re-checked with SymPy: $D D^{-1} = I_3$.
