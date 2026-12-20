---
id: "alin-quiz-01-2024-q05"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 5
question_label: "5"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$AB = BA$"
  - key: "b"
    text: "$(AB)^{T} = A^{T}B^{T}$"
  - key: "c"
    text: "$(A + B)^{2} \\neq A^{2} + 2AB + B^{2}$"
  - key: "d"
    text: "$(A^{-1}B)(B^{-1}A) = I$"
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 4)"
has_diagram: false
has_illegible: false
---

## Problem

Diberikan matriks $A$ dan $B$ yang berukuran $n \times n$. Berikut ini yang selalu BENAR adalah

## Hint

Test each identity by expanding it and regrouping the product.

## Solution

Option d always holds:

$$(A^{-1}B)(B^{-1}A) = A^{-1}(BB^{-1})A = A^{-1}IA = A^{-1}A = I.$$

The others are not always true:

- a. Matrix multiplication is not commutative in general.
- b. The transpose reverses the order: $(AB)^{T} = B^{T}A^{T}$, not $A^{T}B^{T}$.
- c. $(A + B)^{2} = A^{2} + AB + BA + B^{2}$, which equals $A^{2} + 2AB + B^{2}$ whenever $AB = BA$ (for instance $A = B = I$), so the inequality does not always hold.

The correct choice is d.

## Rubric Notes

Moodle review: Question 5, Correct (1.00/1.00). Accepted answer: $(A^{-1}B)(B^{-1}A) = I$.
