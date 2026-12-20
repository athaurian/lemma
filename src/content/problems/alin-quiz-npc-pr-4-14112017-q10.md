---
id: "alin-quiz-npc-pr-4-14112017-q10"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 10
question_label: "B.2"
points: 2
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
correct_choice: "v = (0, 0, 0)"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-4-14112017-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. [2 poin] $A$ adalah matriks berukuran $3 \times 4$. Vektor $v$ berada pada $\operatorname{Null}(A)$ dan $\operatorname{Row}(A)$, maka $v = \ldots$

## Hint

The row space and the null space are orthogonal complements inside $\mathbb{R}^{4}$. What can a vector that is orthogonal to itself be?

## Solution

Since $A$ is $3 \times 4$, both $\operatorname{Null}(A)$ and $\operatorname{Row}(A)$ are subspaces of $\mathbb{R}^{4}$, and $\operatorname{Row}(A) = \operatorname{Null}(A)^{\perp}$: every row of $A$ is orthogonal to every vector in the null space.

If $v \in \operatorname{Null}(A) \cap \operatorname{Row}(A)$, then $v$ is orthogonal to itself, so

$$\langle v, v \rangle = 0.$$

By positive definiteness of the dot product, $v = 0$. Therefore

$$v = (0, 0, 0).$$
