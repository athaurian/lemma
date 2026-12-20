---
id: 'alin-quiz-03-undated-q64'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 64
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
correct_choice: 'SALAH'
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 2)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3).'
---

## Problem

Jika $A$ dapat didiagonalkan, maka himpunan kolom-kolom $A$ bebas linear.

## Hint

A diagonalizable matrix can have a zero eigenvalue. What does that say about its columns?

## Solution

False. $A = \begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix}$ is diagonal, hence diagonalizable, but its columns $(2,0)$ and $(0,0)$ are linearly dependent. Diagonalizability says $A$ has a basis of eigenvectors, not that its columns are independent: the columns are independent exactly when $A$ is invertible.

## Rubric Notes

Official answer (verbatim from the key): **SALAH**. "Matriks yang tidak mempunyai inverse juga dapat didiagonalkan (ingat bahwa tidak mempunyai invers berarti kolom2 $A$ tidak bebas linear). Counterex: $\begin{pmatrix} 2 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$."
