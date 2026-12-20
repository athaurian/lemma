---
id: "alin-quiz-npc-pr-4-14112017-q11"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 11
question_label: "B.3"
points: 2
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
correct_choice: "0"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-4-14112017-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

3. [2 poin] $A$ adalah matriks berukuran $4 \times 2$. Diketahui $\operatorname{rank}(A) = 2$, maka Nulitas(A) = …..

## Hint

Rank-nullity: the number of columns equals rank plus nullity.

## Solution

The matrix $A$ has $4$ rows and $2$ columns, so it maps $\mathbb{R}^{2}$ to $\mathbb{R}^{4}$ and rank-nullity reads

$$\operatorname{rank}(A) + \operatorname{nullity}(A) = 2.$$

With $\operatorname{rank}(A) = 2$,

$$\operatorname{nullity}(A) = 2 - 2 = 0.$$

So $\operatorname{Null}(A) = \{0\}$: a $4 \times 2$ matrix of full column rank has a trivial null space.
