---
id: "alin-quiz-01-2017-q12"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linier (Kelas B)"
paper_slug: "alin-quiz-01-2017-kelas-b"
question_number: 2
question_label: "I.2"
points: 2
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "-160"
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

2. [2] Diberikan $A = \begin{bmatrix} 2 & 0 & 0 \\ 3 & 1 & 0 \\ 3 & 3 & -10 \end{bmatrix}$, maka $\det(2A) =$ [Blank].

## Hint

$A$ is triangular, so $\det(A)$ is the product of its diagonal entries. For a $3 \times 3$ matrix, $\det(2A) = 2^3 \det(A)$.

## Solution

$A$ is lower triangular, so

$$\det(A) = 2 \cdot 1 \cdot (-10) = -20.$$

Scaling a $3 \times 3$ matrix by $2$ multiplies its determinant by $2^3 = 8$:

$$\det(2A) = 2^3 \det(A) = 8 \cdot (-20) = -160.$$

## Rubric Notes

Official answer (verbatim from the rubric): $2^3(-20) = -160$.

Point weight printed in the source: [2]. Re-checked with SymPy: $\det(A) = -20$ and $\det(2A) = -160$.
