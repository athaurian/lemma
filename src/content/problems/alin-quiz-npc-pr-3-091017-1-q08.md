---
id: "alin-quiz-npc-pr-3-091017-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 8
question_label: "B.1"
points: 2
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "short-answer"
correct_choice: "(2, -1, 0, 0, 0)"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-3-091017-1-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
  - "Many answers are possible. The entry records one valid example."
---

## Problem

1. [2] Contoh vektor yang ortogonal terhadap $\vec{v} = (1, 2, 3, 4, 5)$ dan bukan merupakan vektor nol adalah ……..

## Hint

Pick a vector whose dot product with $\vec{v}$ cancels out, and make at least one entry nonzero.

## Solution

A vector $w = (w_1, \dots, w_5)$ is orthogonal to $\vec{v}$ exactly when

$$w_1 + 2w_2 + 3w_3 + 4w_4 + 5w_5 = 0.$$

One simple choice is $w = (2, -1, 0, 0, 0)$, since $2 - 2 = 0$ and $w \neq \vec{0}$. Another valid example is $(5, 0, 0, 0, -1)$. The answer is not unique.
