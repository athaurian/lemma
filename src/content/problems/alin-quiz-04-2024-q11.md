---
id: "alin-quiz-04-2024-q11"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 11
question_label: "11"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$A$ tidak mempunyai inverse"
  - key: "b"
    text: "$A$ dapat didiagonalkan"
  - key: "c"
    text: "$A$ adalah matriks di mana entri-entrinya bilangan positif atau nol"
  - key: "d"
    text: "Multiplisitas aljabar untuk setiap nilai eigen adalah $1$"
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

Jika $A$ mempunyai nilai-nilai eigen $0, 1$, dan $2$, maka dapat disimpulkan bahwa...

## Hint

One eigenvalue is $0$. Recall what an eigenvalue $0$ says about the determinant and invertibility.

## Solution

If $0$ is an eigenvalue of $A$, then $\det(A - 0\cdot I) = \det(A) = 0$, so $A$ is singular and has no inverse. Choice (b) is not forced: $A$ could have repeated eigenvalues (for example a defective $4\times4$ matrix with eigenvalue $0$), and (c) and (d) are likewise not guaranteed. Only (a) follows with certainty.

## Rubric Notes

The official answer key states: "The correct answer is: $A$ tidak mempunyai inverse." (1.00/1.00 marks).

The discussion notes in the same rubric list the equivalences of "$A$ TIDAK mempunyai inverse", including: "$\det(A) = 0$", "$Null(A) \neq \{0\}$", and "Salah satu Nilai eigen $A$ adalah nol".