---
id: "alin-quiz-04-2024-q40"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 40
question_label: "40"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 4 (06 Desember 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 4 2024 bahas.pdf (p. 2)"
has_diagram: false
---

## Problem

$A$ mempunyai nilai eigen $3$, maka $9$ pasti merupakan nilai eigen $A^3$.

## Hint

For an eigenvector $v$ with $Av = \lambda v$, compute $A^2v$ and $A^3v$.

## Solution

If $Av = \lambda v$ with $v \neq 0$, then $A^2v = \lambda^2 v$ and $A^3v = \lambda^3 v$. With $\lambda = 3$, the eigenvalue of $A^3$ is $3^3 = 27$, not $9$ ($9 = 3^2$ is the eigenvalue of $A^2$). False.

## Rubric Notes

The official answer key states: "The correct answer is 'False'." (1.00/1.00 marks).

The discussion notes in the same rubric add: "Jadi nilai eigen $A^k$ untuk vektor eigen yang sama adalah $\lambda^k$. Di soal, $\lambda = 3$. Maka untuk $A^3$: $\lambda^3 = 3^3 = 27$, bukan $9$."