---
id: 'alin-quiz-03-undated-q98'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 98
question_label: 'B.4'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'short-answer'
correct_choice: null
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 10)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3*).'
---

## Problem

Diberikan $A_{n \times n}$ dan salah satu nilai eigennya $\beta$.

a. $Null(A - \beta I) = E_\beta$ atau Ruang Eigen dari $\lambda = \beta$

b. Ruang eigen $E_\beta$ terdiri atas ...

c. Multiplisitas geometri untuk nilai eigen $\beta$ adalah ...

## Hint

The eigenspace is a null space, and its dimension is the geometric multiplicity.

## Solution

a. $E_\beta = \{x : (A - \beta I)x = 0\} = \operatorname{Null}(A - \beta I)$.

b. $E_\beta$ consists of all solutions of $(A - \beta I)x = 0$, that is, the eigenvectors for $\beta$ together with the zero vector.

c. $m_g(\beta) = \dim E_\beta = n - \operatorname{rank}(A - \beta I)$.

## Rubric Notes

Official answer (verbatim from the key):

a. $Null(A - \beta I) = E_\beta$ atau Ruang Eigen dari $\lambda = \beta$
b. himpunan solusi persamaan $Null(A - \beta I)$ / $(A - \beta I)x = 0$ atau vektor eigen yang bersesuaian dengan $\lambda = \beta$ union $\{0\}$
c. Multiplisitas geometri untuk nilai eigen $\beta$ adalah dimensi dari $E_\beta$
