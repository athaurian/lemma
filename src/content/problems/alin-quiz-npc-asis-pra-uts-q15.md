---
id: "alin-quiz-npc-asis-pra-uts-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 15
question_label: "12"
language: "id"
topics:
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
---

## Problem

Setiap vektor dikalikan dengan skalar 2, maka juga merupakan basis

## Hint

Scaling every vector of a basis by the same nonzero constant: does it keep independence and spanning?

## Solution

Read the statement as: multiplying every vector of a basis by $2$ gives another basis. Let $\{v_1, \dots, v_n\}$ be a basis and let $c = 2$.

- Spanning: any $v$ is $\sum a_i v_i = \sum (a_i / c)(c v_i)$, so the scaled set spans the same space.
- Independence: if $\sum a_i (c v_i) = 0$, then $c \sum a_i v_i = 0$. Since $c \neq 0$, $\sum a_i v_i = 0$, which forces all $a_i = 0$.

The scaled set satisfies both conditions, so it is a basis and the statement is **BENAR**.

## Rubric Notes

Official answer (printed on the slide): BENAR.
