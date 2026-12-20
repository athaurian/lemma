---
id: "alin-quiz-01-2017-q11"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linier (Kelas B)"
paper_slug: "alin-quiz-01-2017-kelas-b"
question_number: 1
question_label: "I.1"
points: 2
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "[[1, 0, 0], [0, 1, 0], [0, -k, 1]]"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas B.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas B.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Kamis 12 Oktober 2017)."
---

## Problem

1. [2] Inverse dari matriks $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & k & 1 \end{bmatrix}$ (k adalah bilangan riil bukan nol) adalah [Blank].

## Hint

The matrix is the identity with one extra entry $k$ in position $(3,2)$. The inverse cancels it with $-k$.

## Solution

Let $M = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & k & 1 \end{bmatrix}$. It is lower triangular with all diagonal entries equal to 1, so $\det M = 1$ and $M$ is invertible. Multiplying,

$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & k & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -k & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix},$$

so the inverse is the second matrix.

## Rubric Notes

Official answer (verbatim from the rubric, math in KaTeX):

$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -k & 1 \end{bmatrix}$$

Point weight printed in the source: [2]. Re-checked with SymPy: $M M^{-1} = I_3$.
