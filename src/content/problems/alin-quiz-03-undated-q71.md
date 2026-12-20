---
id: 'alin-quiz-03-undated-q71'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 71
question_label: 'A.B'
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
correct_choice: 'SALAH'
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

Diberikan matriks $A$ dan vektor $x$. Jika $Ax = ax$, untuk suatu skalar $a$, maka $a$ adalah nilai eigen dari $A$.

## Hint

What does the definition of an eigenvector require about $x$?

## Solution

False as stated: an eigenvalue must come with a nonzero eigenvector, and $x$ could be the zero vector. For any $A$ and any scalar $a$, $A0 = a0 = 0$, so the equation alone does not force $a$ to be an eigenvalue. If $x \neq 0$, then the conclusion is correct. For example $A = I$ and $a = 7$ satisfy $A0 = 7 \cdot 0$, but $7$ is not an eigenvalue of $I$.

## Rubric Notes

Official answer (verbatim from the key): **SALAH**. "hanya berlaku ketika $x$ tidak sama dengan 0. Jika $x$ vektor 0 maka $x$ bukan vektor eigen, sehingga $a$ bukan nilai eigen."
