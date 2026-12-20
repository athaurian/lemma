---
id: "alin-quiz-01-2017-q02"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-01-2017-kelas-ac"
question_number: 2
question_label: "I.2"
points: 2
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "-20k^3"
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

2. [2] Diberikan $A = \begin{bmatrix} -10 & 5 & 5 \\ 0 & 2 & 5 \\ 0 & 0 & 1 \end{bmatrix}$ dan $k$ merupakan bilangan riil, maka $\det(kA) =$ [Blank].

## Hint

For an $n \times n$ matrix, $\det(kA) = k^n \det(A)$. Here $\det(A)$ is immediate because $A$ is triangular.

## Solution

$A$ is upper triangular, so its determinant is the product of the diagonal entries:

$$\det(A) = (-10)(2)(1) = -20.$$

Since $A$ is $3 \times 3$, scaling by $k$ multiplies the determinant by $k^3$:

$$\det(kA) = k^3 \det(A) = -20k^3.$$

## Rubric Notes

Official answer (verbatim from the rubric): $-20k^3$.

Point weight printed in the source: [2]. Re-checked with SymPy: $\det(A) = -20$ and $\det(kA) = -20k^3$.
