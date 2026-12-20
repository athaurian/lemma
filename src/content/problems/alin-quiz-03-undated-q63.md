---
id: 'alin-quiz-03-undated-q63'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 63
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 2)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3).'
---

## Problem

Tiga vektor eigen berbeda dapat bersesuaian dengan satu nilai eigen yang sama.

## Hint

Take one eigenvector and multiply it by different nonzero scalars.

## Solution

Yes. If $v \neq 0$ is an eigenvector with eigenvalue $\lambda$, then $Av = \lambda v$, and for any nonzero scalars $c_1 \neq c_2 \neq c_3$ the vectors $c_1v, c_2v, c_3v$ are three different eigenvectors, all with the same eigenvalue $\lambda$. For example with $A = I$, every nonzero vector is an eigenvector with eigenvalue $1$.

## Rubric Notes

Official answer (verbatim from the key): **BENAR**. "Misal $a$ adalah vektor eigen yang bersesuaian dengan $k$. Maka $2a$, $3a$, $4a$ adalah vektor eigen yang bersesuaian dengan $k$ juga karena berada pada ruang eigen yang sama."
