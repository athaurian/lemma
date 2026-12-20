---
id: "alin-quiz-npc-pr-3-091017-1-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 11
question_label: "B.4"
points: 3
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "R^3"
  - "3"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-3-091017-1-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

4. [3] Jika diberikan himpunan $C = \{(0,-1,0),(1,0,0),(0,2,1),(-2,2,0)\}$, maka $\operatorname{Span}(C) =$ ….. dan dimensi dari $\operatorname{Span}(C)$ adalah …

## Hint

Check whether one of the four vectors is a linear combination of the others, then take the rank.

## Solution

Observe that

$$(-2, 2, 0) = -2(1, 0, 0) - 2(0, -1, 0),$$

so the fourth vector is redundant. The remaining three are independent: if

$$a(0,-1,0) + b(1,0,0) + c(0,2,1) = (0,0,0),$$

then the third coordinate gives $c = 0$, the first gives $b = 0$, and the second gives $a = 0$. Since $\mathbb{R}^3$ has dimension $3$, these three vectors span all of it:

$$\operatorname{Span}(C) = \mathbb{R}^3, \qquad \dim \operatorname{Span}(C) = 3.$$
