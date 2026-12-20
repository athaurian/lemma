---
id: "alin-quiz-npc-pr-4-14112017-q01"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 1
question_label: "A.1"
points: 3
language: "id"
topics:
  - "vector-spaces"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are inferred from the printed deadline (Rabu, 22 November 2017) as 2017/2018 Odd. The paper does not print them explicitly."
---

## Problem

1. [3 poin] Jika $\operatorname{rank}(A^{T}) = \operatorname{rank}(A)$, maka $\operatorname{nullity}(A^{T}) = \operatorname{nullity}(A)$.

## Hint

Apply rank-nullity to $A$ and to $A^{T}$ separately, remembering that $\operatorname{rank}(A^{T}) = \operatorname{rank}(A)$ holds for every matrix.

## Solution

**Salah** (false). For every $m \times n$ matrix $A$ we have $\operatorname{rank}(A^{T}) = \operatorname{rank}(A)$, so the hypothesis is always true and says nothing about the shape of $A$. By rank-nullity,

$$\operatorname{nullity}(A) = n - \operatorname{rank}(A), \qquad \operatorname{nullity}(A^{T}) = m - \operatorname{rank}(A),$$

so the two nullities agree exactly when $m = n$.

Counterexample: for $A = \begin{bmatrix} 1 & 0 \end{bmatrix}$ we have $\operatorname{rank}(A) = \operatorname{rank}(A^{T}) = 1$, but $\operatorname{nullity}(A) = 2 - 1 = 1$ while $\operatorname{nullity}(A^{T}) = 1 - 1 = 0$.

For square matrices the statement is true, because $m = n$ forces the two nullities to be equal.
