---
id: "alin-quiz-npc-pr-4-14112017-q07"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 7
question_label: "A.7"
points: 3
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

7. [3 poin] Bila SPL $Ax = b$ konsisten, maka tidak ada penyelesaian kuadrat terkecil untuk SPL tersebut.

## Hint

An exact solution has zero residual. Compare its residual with the smallest possible value of $\lVert Ax - b \rVert$.

## Solution

**Salah** (false). If $Ax = b$ is consistent, take an exact solution $x_{0}$ with $Ax_{0} = b$. Then

$$\lVert Ax_{0} - b \rVert = 0,$$

and a norm is never negative, so $x_{0}$ minimizes $\lVert Ax - b \rVert$: it is a least squares solution (in fact the least squares solutions are exactly the exact solutions of a consistent system).

Least squares solutions always exist, consistent or not, because they solve the normal equations $A^{T}Ax = A^{T}b$, which are always consistent. Consistency only makes the minimal residual equal to $0$.
