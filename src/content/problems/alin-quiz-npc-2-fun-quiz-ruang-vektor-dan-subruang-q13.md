---
id: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 2 Ruang Vektor dan Subruang"
paper_slug: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang"
question_number: 13
question_label: "13"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/2. Fun Quiz Ruang Vektor dan Subruang.pdf (p. 20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No academic year or term is printed. The deck is dated 29 Maret 2021, so both are recorded as Unknown."
---

## Problem

$P_2$ adalah subruang $P_3$ ...

## Hint

Check the three subspace criteria for $P_2$ inside $P_3$: nonempty subset, closure under addition, closure under scalar multiplication.

## Solution

$P_2 = \{a_0 + a_1 x + a_2 x^2\}$ is a subset of $P_3 = \{p_0 + p_1 x + p_2 x^2 + p_3 x^3\}$, since every polynomial of degree at most 2 also has degree at most 3 (take $p_3 = 0$). The set is nonempty, for example $1 + 2x + 3x^2 \in P_2$. It is closed under addition,

$$(a_0 + a_1 x + a_2 x^2) + (p_0 + p_1 x + p_2 x^2) = (a_0 + p_0) + (a_1 + p_1)x + (a_2 + p_2)x^2 \in P_2,$$

and under scalar multiplication,

$$k(a_0 + a_1 x + a_2 x^2) = ka_0 + ka_1 x + ka_2 x^2 \in P_2.$$

Hence $P_2$ is a subspace of $P_3$ and the statement is BENAR.

## Rubric Notes

Official answer (p. 20): Benar.
