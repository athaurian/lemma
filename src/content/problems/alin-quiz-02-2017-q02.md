---
id: "alin-quiz-02-2017-q02"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-02-2017-kelas-ac"
question_number: 2
question_label: "I.2"
points: 3
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "12, 4, 8"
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

2. [3] Nilai eigen dari matriks $A = \begin{bmatrix} 12 & 0 & 0 \\ 5 & 4 & 0 \\ 1 & 1 & 8 \end{bmatrix}$ adalah [Blank].

## Hint

$A$ is lower triangular, so its characteristic polynomial is the product of the diagonal terms.

## Solution

For a triangular matrix the eigenvalues are exactly the diagonal entries. Concretely,

$$\det(A - \lambda I) = (12 - \lambda)(4 - \lambda)(8 - \lambda),$$

which is zero exactly at $\lambda = 12$, $\lambda = 4$, and $\lambda = 8$. So the eigenvalues are 12, 4, and 8.

## Rubric Notes

Official answer (verbatim from the rubric): 12, 4, dan 8.

Point weight printed in the source: [3]. Re-checked with SymPy: the eigenvalues of $A$ are $\{12, 4, 8\}$.
