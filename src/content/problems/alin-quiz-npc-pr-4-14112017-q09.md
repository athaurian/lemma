---
id: "alin-quiz-npc-pr-4-14112017-q09"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 9
question_label: "B.1"
points: 4
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
correct_choice: "rank(B) = 3 dan nullity(B) = 2"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-4-14112017-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

1. [4 poin] Diberikan matriks $B = \begin{bmatrix} 1 & 0 & 2 & 3 & 4 \\ 0 & 1 & 3 & 1 & -5 \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$, maka $\operatorname{rank}(B) = \ldots$ dan $\operatorname{nullity}(B) = \ldots$

## Hint

Count the pivots of the row echelon form, then use rank-nullity with the number of columns.

## Solution

The matrix $B$ is $4 \times 5$ and is already in row echelon form. Its nonzero rows are the first three, with pivots in columns $1$, $2$ and $4$, so

$$\operatorname{rank}(B) = 3.$$

By rank-nullity, $\operatorname{rank}(B) + \operatorname{nullity}(B) = 5$, hence

$$\operatorname{nullity}(B) = 5 - 3 = 2.$$

The null space is spanned by $\begin{bmatrix} -2 \\ -3 \\ 1 \\ 0 \\ 0 \end{bmatrix}$ and $\begin{bmatrix} -4 \\ 5 \\ 0 \\ 0 \\ 1 \end{bmatrix}$, from the free variables $x_{3}$ and $x_{5}$, which confirms dimension $2$.
