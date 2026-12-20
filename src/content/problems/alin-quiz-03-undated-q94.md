---
id: 'alin-quiz-03-undated-q94'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 94
question_label: 'A.5'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 9)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3*).'
---

## Problem

Jika $R^n$ mempunyai basis terdiri atas vektor-vektor eigen dari $A$, maka $A$ dapat didiagonalkan.

## Hint

Build $P$ from the eigenvector basis and compute $P^{-1}AP$.

## Solution

True. Let $P$ have the eigenvector basis as columns and $D$ the diagonal matrix of the corresponding eigenvalues. Then $AP = PD$ with $P$ invertible, so $A = PDP^{-1}$ is diagonalizable.

## Rubric Notes

Official answer (verbatim from the key): **BENAR**. "misalkan basis tersebut $\{v_1, v_2, \dots, v_n\}$ merupakan vektor eigen, setiap vektor eigen diambil dari basis-basis ruang eigen yang berbeda. Artinya jumlah mult.geom untuk semua nilai eigen adalah $n$ yaitu sama dengan jumlah mult.alj."
