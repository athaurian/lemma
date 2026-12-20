---
id: 'alin-quiz-03-undated-q92'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 92
question_label: 'A.3'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'determinants'
difficulty: 2
question_format: 'true-false'
choices:
  - key: 'BENAR'
    text: 'BENAR'
  - key: 'SALAH'
    text: 'SALAH'
correct_choice: 'BENAR'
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

Jika $0$ adalah nilai eigen $A$, maka $A^3$ tidak mempunyai inverse.

## Hint

An eigenvalue $0$ means $det(A) = 0$. What is $det(A^3)$?

## Solution

True. $0$ is an eigenvalue, so $\det(A - 0I) = \det(A) = 0$. Then $\det(A^3) = \det(A)^3 = 0$, so $A^3$ is singular and has no inverse.

## Rubric Notes

Official answer (verbatim from the key): **BENAR**. "$\det(A - \lambda I) = 0 \Leftrightarrow \det(A - 0 \cdot I) = 0 \Leftrightarrow \det(A) = 0$. jika $\det(A) = 0 \to \det(A^3) = 0^3 = 0$, maka $A^3$ tidak mempunyai invers."
