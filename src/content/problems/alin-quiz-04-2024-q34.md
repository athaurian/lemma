---
id: "alin-quiz-04-2024-q34"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 34
question_label: "34"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$T(a+bx+cx^2) = a + x + cx^2$"
  - key: "b"
    text: "$T(a+bx+cx^2) = (a+b) + cx^2$"
  - key: "c"
    text: "$T(a+bx+cx^2) = 0$"
  - key: "d"
    text: "$T(a+bx+cx^2) = a + (b+c)x + (a+c)x^2$"
correct_choice: "a"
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

Berikut ini yang BUKAN operator linear di $P^3$...

## Hint

Check $T(0)$ and whether each coefficient of the output depends linearly on the input coefficients.

## Solution

For (a), $T(0) = x \neq 0$, so this map is not linear (the coefficient of $x$ is fixed at $1$ regardless of $b$). The other maps are linear: (b) has output coefficients $(a+b)$ and $c$, (c) is the zero map, and (d) has coefficients $a$, $b+c$, $a+c$, all linear in $(a,b,c)$. The correct choice is (a).

## Rubric Notes

The official answer key states: "The correct answer is: $T(a+bx+cx^2) = a + x + cx^2$." (1.00/1.00 marks).
