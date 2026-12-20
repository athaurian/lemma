---
id: 'alin-quiz-03-undated-q85'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 85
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 7)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS **3).'
---

## Problem

Diberikan matriks $A$ bagaimana prosedur menentukan apakah skalar $k$ nilai eigen dari $A$ atau bukan?

## Hint

Use the equivalence between eigenvalue, singularity of $A - kI$, and a zero determinant.

## Solution

Form $A - kI$ and compute its determinant. The scalar $k$ is an eigenvalue of $A$ exactly when $\det(A - kI) = 0$ (equivalently, when $A - kI$ is not invertible, or when the system $(A - kI)x = 0$ has a nonzero solution). If $\det(A - kI) \neq 0$, then $k$ is not an eigenvalue.

## Rubric Notes

Official answer (verbatim from the key):

Prosedur:
- Bentuk matriks $(A-kI)$
- Tentukan $x = \det(A-kI)$
- Jika $x = 0$ maka $k$ merupakan nilai eigen $A$, else not
