---
id: 'alin-quiz-03-undated-q83'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 83
question_label: 'A.4'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 7)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS **3).'
---

## Problem

Jika $R^n$ mempunyai basis terdiri atas vektor-vektor eigen dari $A$, maka $A$ dapat didiagonalkan.

## Hint

Write the basis as the columns of $P$ and compute $AP$.

## Solution

True. If $\{v_1,\dots,v_n\}$ is a basis of $R^n$ with $Av_i = \lambda_i v_i$ and $P = (v_1 \mid \dots \mid v_n)$, then $P$ is invertible and $AP = PD$ with $D = \operatorname{diag}(\lambda_1,\dots,\lambda_n)$. Hence $A = PDP^{-1}$ is diagonalizable.

## Rubric Notes

Official answer (verbatim from the key): **BENAR**. "misalkan basis tersebut $\{v_1, v_2, \dots, v_n\}$ merupakan vektor eigen, setiap vektor eigen diambil dari basis-basis ruang eigen yang berbeda. Artinya jumlah mult.geom untuk semua nilai eigen adalah $n$ yaitu sama dengan jumlah mult.alj."
