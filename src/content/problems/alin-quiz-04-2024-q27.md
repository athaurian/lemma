---
id: "alin-quiz-04-2024-q27"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 27
question_label: "27"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Semua jawaban lainnya benar"
  - key: "b"
    text: '$Null(B) \neq \{0\}$'
  - key: "c"
    text: '$\det(B) = 0$'
  - key: "d"
    text: "Hasil kali semua nilai eigen $B$ sama dengan nol"
correct_choice: "a"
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

$A$ dan $B$ similar. $A$ tidak mempunyai inverse, maka...

## Hint

Similar matrices share determinant. From a singular $A$, work out what that means for $B$.

## Solution

Similar matrices have equal determinants, so $\det(B) = \det(A) = 0$ (since $A$ is not invertible), which proves (c). A zero determinant means $B$ is singular, so $Null(B) \neq \{0\}$, proving (b). The product of the eigenvalues equals the determinant, so that product is $0$, proving (d). Since (b), (c), and (d) all hold, the correct choice is (a).

## Rubric Notes

The official answer key states: "The correct answer is: Semua jawaban lainnya benar." (1.00/1.00 marks).
