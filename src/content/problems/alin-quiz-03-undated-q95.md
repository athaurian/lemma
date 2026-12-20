---
id: 'alin-quiz-03-undated-q95'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 95
question_label: 'B.1'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'short-answer'
correct_choice: null
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 9)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3*).'
---

## Problem

Diberikan matriks $A$ dan salah satu nilai eigennya yaitu $k$, bagaimana prosedur untuk menentukan semua vektor eigen yang bersesuaian dengan $k$?

## Hint

Solve $(A - kI)x = 0$ and remove the zero vector from the solution set.

## Solution

Form $A - kI$, solve $(A - kI)x = 0$ by row reduction, and describe the general solution. The solution set is the eigenspace $E_k$. All eigenvectors for $k$ are its nonzero elements: if the general solution is $x = t_1 w_1 + \cdots + t_r w_r$, take all choices of $t_i$ not all zero.

## Rubric Notes

Official answer (verbatim from the key):

Prosedur:
- Bentuk SPL $(A-kI)x = 0$
- menyelesaikan SPL
- himpunan semua vektor solusi SPL yang tidak sama dengan vektor nol, merupakan vektor eigen yang bersesuaian dengan $k$
