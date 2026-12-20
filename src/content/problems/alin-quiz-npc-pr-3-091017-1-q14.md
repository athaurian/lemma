---
id: "alin-quiz-npc-pr-3-091017-1-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 14
question_label: "B.7"
points: 3
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
correct_choice: "6(1) + 4(x + 1) - 3(x^2 + x) + 7x^3"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-3-091017-1-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

7. [3] Diketahui $S = \{1, x + 1, x^{2} + x, x^{3}\}$ merupakan salah satu basis dari $P^{3}$. Oleh karena itu, bila $p(x) = 10 + x - 3x^{2} + 7x^{3}$ dinyatakan sebagai kombinasi linier dari vektor-vektor di $S$, maka $p(x) =$ ….

## Hint

Write $p(x) = c_1(1) + c_2(x+1) + c_3(x^2+x) + c_4 x^3$ and match coefficients by degree.

## Solution

Write

$$p(x) = c_1(1) + c_2(x + 1) + c_3(x^2 + x) + c_4 x^3 = c_1 + c_2 + (c_2 + c_3)x + c_3 x^2 + c_4 x^3.$$

Matching with $10 + x - 3x^2 + 7x^3$:

$$c_4 = 7, \quad c_3 = -3, \quad c_2 + c_3 = 1 \Rightarrow c_2 = 4, \quad c_1 + c_2 = 10 \Rightarrow c_1 = 6.$$

Hence

$$p(x) = 6(1) + 4(x + 1) - 3(x^2 + x) + 7x^3.$$
