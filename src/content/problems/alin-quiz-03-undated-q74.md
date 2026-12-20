---
id: 'alin-quiz-03-undated-q74'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 74
question_label: 'A.E'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 5)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS 3*).'
---

## Problem

Jika $A$ mempunyai kolom atau baris nol, maka $0$ adalah nilai eigen dari $A$.

## Hint

A zero column means $Ae_j = 0$ for some standard basis vector. For a zero row, think about $A^T$.

## Solution

True. If the $j$-th column of $A$ is zero, then $Ae_j = 0 = 0 \cdot e_j$ with $e_j \neq 0$, so $0$ is an eigenvalue. If a row is zero, then $A^T$ has a zero column, so $0$ is an eigenvalue of $A^T$. Since $A$ and $A^T$ have the same characteristic polynomial, $0$ is also an eigenvalue of $A$. Equivalently, a matrix with a zero row or column has determinant $0$, so it is singular and $0$ is an eigenvalue.

## Rubric Notes

Official answer (verbatim from the key): **BENAR**. "$A$ tidak mempunyai invers, maka salah satu nilai eigen dari $A$ adalah 0. (ini sudah benar)"
