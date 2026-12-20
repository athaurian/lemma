---
id: "alin-quiz-02-2017-q01"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-02-2017-kelas-ac"
question_number: 1
question_label: "I.1"
points: 2
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "Nulitas(A) = 3"
  - "Rank(A) = 3"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
---

## Problem

1. [2] $A = \begin{bmatrix} 1 & 0 & -4 & -8 & -3 & 5 \\ 0 & 1 & -2 & -10 & -1 & 5 \\ 0 & 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}$, maka Nulitas(A) = [Blank] dan Rank(A) = [Blank].

## Hint

The matrix is already in row echelon form. Rank is the number of pivots, and the rank-nullity theorem gives the nullity as the number of columns minus the rank.

## Solution

The matrix is $4 \times 6$ with three nonzero rows whose leading entries are in columns 1, 2 and 3, so it has 3 pivots and

$$\operatorname{rank}(A) = 3.$$

The rank-nullity theorem gives

$$\operatorname{nullity}(A) = 6 - 3 = 3,$$

which matches the three free variables in columns 4, 5 and 6. So Nulitas(A) = 3 and Rank(A) = 3.

## Rubric Notes

Official answer (verbatim from the rubric): Nulitas(A) = 3 dan Rank(A) = 3.

Point weight printed in the source: [2]. Re-checked with SymPy: $\operatorname{rank}(A) = 3$ and the nullity is $6 - 3 = 3$.
