---
id: "alin-quiz-01-2024-q47"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 47
question_label: "47"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 36)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 36)"
has_diagram: false
has_illegible: false
---

## Problem

Hasil kali dua matriks yang memiliki inverse menghasilkan matriks yang mempunyai inverse juga.

## Hint

Guess the inverse of $AB$ from the inverses of $A$ and $B$.

## Solution

If $A$ and $B$ are invertible, then

$$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I,$$

and similarly $(B^{-1}A^{-1})(AB) = I$. Hence $AB$ is invertible with $(AB)^{-1} = B^{-1}A^{-1}$. The statement is True.

## Rubric Notes

Moodle review: Question 47, Correct (1.00/1.00). Accepted answer: True.
