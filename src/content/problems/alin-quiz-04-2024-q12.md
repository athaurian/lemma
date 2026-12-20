---
id: "alin-quiz-04-2024-q12"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 12
question_label: "12"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 4 (06 Desember 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 4 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

$A_{n\times n}$ tidak mempunyai invers, maka tidak ada basis dari $R^n$ yang terdiri atas vektor-vektor eigen dari $A$.

## Hint

A singular matrix can still have a full set of eigenvectors. Try a diagonal matrix with one zero entry.

## Solution

The implication fails. Take $A = \operatorname{diag}(0,1,\dots,1)$. This $A$ is singular, yet the standard basis $e_1,\dots,e_n$ consists of eigenvectors (of $0$ and $1$), so $R^n$ does have an eigenvector basis. Being singular only forces $0$ to be an eigenvalue, and a matrix with $0$ as an eigenvalue can still be diagonalizable. False.

## Rubric Notes

The official answer key states: "The correct answer is 'False'." (1.00/1.00 marks).

The discussion notes in the same rubric add: "Tidak mempunyai invers artinya $\det(A) = 0$ yang berarti ada eigenvalue $0$. Tapi punya eigenvalue $0$ tidak berarti tidak bisa punya basis yang seluruhnya eigenvector. ... Matriks tidak perlu invertibel untuk didiagonalkan."