---
id: 'alin-quiz-03-undated-q82'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 82
question_label: 'A.3'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 1
question_format: 'true-false'
choices:
  - key: 'BENAR'
    text: 'BENAR'
  - key: 'SALAH'
    text: 'SALAH'
correct_choice: 'BENAR'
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

Jika $\det(A) = 0$, maka $A$ mempunyai nilai eigen $0$.

## Hint

Evaluate the characteristic polynomial at $lambda = 0$.

## Solution

True. $\det(A - 0 \cdot I) = \det(A) = 0$, so $\lambda = 0$ is a root of the characteristic polynomial $\det(A - \lambda I)$ and hence an eigenvalue. Equivalently, $A$ is singular, so $Ax = 0$ has a nonzero solution $x$, and $Ax = 0 \cdot x$.

## Rubric Notes

Official answer (verbatim from the key): **BENAR**. "$\det(A - \lambda I) = 0 \Leftrightarrow \det(A) = 0 \Leftrightarrow \det(A - 0 \cdot I) = 0 \Rightarrow 0$ merupakan nilai eigen $A$."
