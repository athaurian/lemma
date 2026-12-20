---
id: "alin-quiz-02-2017-q10"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas B)"
paper_slug: "alin-quiz-02-2017-kelas-b"
question_number: 1
question_label: "I.1"
points: 2
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "Nulitas(A) = 0"
  - "Rank(A) = 3"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas B.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas B.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
---

## Problem

1. [2] $A = \begin{bmatrix} 1 & 0 & 3 \\ 0 & 1 & 6 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$, maka Nulitas(A) = [Blank] dan Rank(A) = [Blank].

## Hint

Count the pivots. Extra zero rows do not raise the rank, and the rank-nullity theorem gives the nullity from the number of columns.

## Solution

The matrix is $5 \times 3$ with three nonzero rows whose leading entries are in columns 1, 2 and 3. So it has 3 pivots and

$$\operatorname{rank}(A) = 3.$$

By rank-nullity,

$$\operatorname{nullity}(A) = 3 - 3 = 0,$$

so Nulitas(A) = 0 and Rank(A) = 3.

## Rubric Notes

Official answer (verbatim from the rubric): Nulitas(A) = 0 dan Rank(A) = 3.

Point weight printed in the source: [2]. Re-checked with SymPy: $\operatorname{rank}(A) = 3$ and the nullity is $3 - 3 = 0$.
