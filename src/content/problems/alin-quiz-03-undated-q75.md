---
id: 'alin-quiz-03-undated-q75'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 75
question_label: 'A.F'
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

$A$ berordo $3 \times 3$ dan memiliki tiga nilai eigen berbeda, maka $A$ dapat didiagonalkan.

## Hint

For each eigenvalue, compare geometric and algebraic multiplicity.

## Solution

True. Three distinct eigenvalues of a $3 \times 3$ matrix each have algebraic multiplicity $1$. Since $1 \le m_g(\lambda) \le m_a(\lambda) = 1$, every geometric multiplicity is $1$ and their sum is $3$. Hence there are three linearly independent eigenvectors and $A$ is diagonalizable. More generally, $n$ distinct eigenvalues always imply diagonalizability for an $n \times n$ matrix.

## Rubric Notes

Official answer (verbatim from the key): **BENAR**. "Matriks $n \times n$ dengan $n$ nilai eigen berbeda maka $n = \sum_{i=1}^{k} m_g(\lambda_i) = n$ = jumlah multiplisitas aljabar untuk semua nilainya. atau Untuk setiap nilai eigen $m_g(\lambda_i) = m_a(\lambda_i) = 1$."
