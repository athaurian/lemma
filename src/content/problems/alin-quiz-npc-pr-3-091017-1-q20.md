---
id: "alin-quiz-npc-pr-3-091017-1-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 20
question_label: "C.6"
points: 3
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
correct_choice: "[1, 2, 5]^T"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-3-091017-1-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

6. [3] Carilah matriks koordinat vektor $v = (2, 3, 23)$ relatif terhadap basis $B = \{(-3, 0, 4), (0, -1, 2), (1, 1, 3)\}$.

## Hint

Solve $c_1(-3,0,4) + c_2(0,-1,2) + c_3(1,1,3) = (2,3,23)$ and put the coefficients in a column.

## Solution

We need $c_1, c_2, c_3$ with

$$c_1(-3, 0, 4) + c_2(0, -1, 2) + c_3(1, 1, 3) = (2, 3, 23).$$

Comparing coordinates:

$$-3c_1 + c_3 = 2, \quad -c_2 + c_3 = 3, \quad 4c_1 + 2c_2 + 3c_3 = 23.$$

From the first two equations, $c_3 = 2 + 3c_1$ and $c_2 = c_3 - 3 = 3c_1 - 1$. Substituting into the third:

$$4c_1 + 2(3c_1 - 1) + 3(2 + 3c_1) = 19c_1 + 4 = 23,$$

so $c_1 = 1$, $c_3 = 5$, and $c_2 = 2$. Therefore

$$[v]_B = \begin{bmatrix} 1 \\ 2 \\ 5 \end{bmatrix}.$$

Check: $1(-3,0,4) + 2(0,-1,2) + 5(1,1,3) = (-3+5, -2+5, 4+4+15) = (2,3,23) = v$.
