---
id: "alin-quiz-npc-pr-3-091017-1-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 17
question_label: "C.3"
points: 10
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
correct_choice: "bebas linier"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-3-091017-1-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

3. [10] Tentukan apakah vektor-vektor $v_{1} = (3, 1, 0, 1)$, $v_{2} = (5, 2, 0, 1)$, $v_{3} = (1, 0, -1, 2)$ bebas linier atau bergantung linier.

## Hint

Set up $c_1 v_1 + c_2 v_2 + c_3 v_3 = 0$ and solve the resulting homogeneous system.

## Solution

Solve

$$c_1(3,1,0,1) + c_2(5,2,0,1) + c_3(1,0,-1,2) = (0,0,0,0).$$

Comparing coordinates:

$$3c_1 + 5c_2 + c_3 = 0, \quad c_1 + 2c_2 = 0, \quad -c_3 = 0, \quad c_1 + c_2 + 2c_3 = 0.$$

The third equation gives $c_3 = 0$. The second gives $c_1 = -2c_2$. Substituting into the first: $3(-2c_2) + 5c_2 = -c_2 = 0$, so $c_2 = 0$ and then $c_1 = 0$. The fourth equation is then also satisfied.

The only solution is $c_1 = c_2 = c_3 = 0$, so the vectors are **bebas linier** (linearly independent).
