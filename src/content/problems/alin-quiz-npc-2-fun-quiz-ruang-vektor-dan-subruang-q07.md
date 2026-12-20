---
id: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 2 Ruang Vektor dan Subruang"
paper_slug: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang"
question_number: 7
question_label: "7"
language: "id"
topics:
  - "vectors-in-plane-and-space"
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/2. Fun Quiz Ruang Vektor dan Subruang.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No academic year or term is printed. The deck is dated 29 Maret 2021, so both are recorded as Unknown."
---

## Problem

Jumlahan dua vektor pada bidang bersifat komutatif dan asosiatif.

## Hint

Write the vectors in components and use the field properties of the real numbers.

## Solution

Let $\mathbf{a} = (a_1, a_2)$, $\mathbf{b} = (b_1, b_2)$ and $\mathbf{c} = (c_1, c_2)$. For commutativity,

$$\mathbf{a} + \mathbf{b} = (a_1 + b_1, a_2 + b_2) = (b_1 + a_1, b_2 + a_2) = \mathbf{b} + \mathbf{a},$$

using the commutativity of real addition componentwise. For associativity,

$$(\mathbf{a} + \mathbf{b}) + \mathbf{c} = ((a_1 + b_1) + c_1, (a_2 + b_2) + c_2) = (a_1 + (b_1 + c_1), a_2 + (b_2 + c_2)) = \mathbf{a} + (\mathbf{b} + \mathbf{c}),$$

using the associativity of real addition. Both properties are true, so the statement is BENAR.

## Rubric Notes

Official answer (p. 13): BENAR. The source proof takes arbitrary $\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{R}^2$ and applies "sifat komutatif bil. nyata" and "sifat asosiatif bil. nyata" componentwise.
