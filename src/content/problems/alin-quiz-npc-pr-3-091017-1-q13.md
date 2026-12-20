---
id: "alin-quiz-npc-pr-3-091017-1-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 13
question_label: "B.6"
points: 3
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "short-answer"
correct_choice: "(2, -6, 12)"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-3-091017-1-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

6. [3] Bila $u = (3, 3, 1)$ dan $v = (0, 4, 2)$, maka $u \times v =$ …..

## Hint

Expand the formal determinant with the standard basis vectors in the first row.

## Solution

$$u \times v = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ 3 & 3 & 1 \\ 0 & 4 & 2 \end{vmatrix} = \mathbf{i}(3 \cdot 2 - 1 \cdot 4) - \mathbf{j}(3 \cdot 2 - 1 \cdot 0) + \mathbf{k}(3 \cdot 4 - 3 \cdot 0).$$

Therefore

$$u \times v = (2, -6, 12).$$

As a check, $(3,3,1) \cdot (2,-6,12) = 6 - 18 + 12 = 0$ and $(0,4,2) \cdot (2,-6,12) = 0 - 24 + 24 = 0$, so the result is orthogonal to both factors.
