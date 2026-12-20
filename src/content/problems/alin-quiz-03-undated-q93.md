---
id: 'alin-quiz-03-undated-q93'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 93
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 9)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3*).'
---

## Problem

Terdapat matriks yang salah satu nilai eigennya mempunyai multiplisitas geometri sama dengan 0.

## Hint

The geometric multiplicity is the dimension of an eigenspace. Can an eigenspace be the zero space?

## Solution

False. If $\lambda$ is an eigenvalue, there is $x \neq 0$ with $Ax = \lambda x$, so $x \in E_\lambda$ and $\dim E_\lambda \ge 1$. The geometric multiplicity $m_g(\lambda) = \dim E_\lambda$ is therefore always at least $1$ for an eigenvalue (and $0$ only for a scalar that is not an eigenvalue at all, where $E_\lambda = \{0\}$).

## Rubric Notes

Official answer (verbatim from the key): **SALAH**. "Jika $mult(\lambda) = 0 \Rightarrow E_\lambda = \{0\} \Rightarrow$ dimensi 0. Persamaan $(A-kI)x=0$ minimal akan punya 1 solusi $x$ non-trivial selain 0. Eigenspace minimal harus punya dimensi 1..."
