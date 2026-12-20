---
id: 'alin-quiz-03-undated-q76'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 76
question_label: 'B.C'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'short-answer'
correct_choice: null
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

Diberikan matriks $A$ dan salah satu nilai eigennya yaitu $k$, bagaimana prosedur untuk menentukan semua vektor eigen yang bersesuaian dengan $k$?

## Hint

Find the null space of $A - kI$ and discard the zero vector.

## Solution

Form $A - kI$ and solve the homogeneous system $(A - kI)x = 0$ by row reduction. Every solution $x$ satisfies $Ax = kx$, so the solution set is the eigenspace $E_k$. The eigenvectors corresponding to $k$ are exactly the nonzero solutions, that is $E_k \setminus \{0\}$. Describe them as $x = t_1 w_1 + \cdots + t_r w_r$ with not all $t_i$ zero, where $\{w_1,\dots,w_r\}$ is a basis of $E_k$.

## Rubric Notes

Official answer (verbatim from the key):

Prosedur:
- Bentuk SPL $(A-kI)x = 0$
- menyelesaikan SPL
- himpunan semua vektor solusi SPL yang tidak sama dengan vektor nol, merupakan vektor eigen yang bersesuaian dengan $k$
