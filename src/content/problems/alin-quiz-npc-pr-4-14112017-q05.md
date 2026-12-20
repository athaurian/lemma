---
id: "alin-quiz-npc-pr-4-14112017-q05"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 5
question_label: "A.5"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

5. [3 poin] Kolom - kolom $A$ bebas linier, maka penyelesaian kuadrat terkecil dari $Ax = b$ adalah $x = A^{-1}b$.

## Hint

Independent columns do not make a non-square matrix invertible. Check what the normal equations give, and try a $2 \times 1$ example.

## Solution

**Salah** (false) as stated. If the columns of $A$ are linearly independent, the least squares solution is unique and equals

$$x = (A^{T}A)^{-1}A^{T}b,$$

which is defined even when $A$ is not square. The expression $A^{-1}b$ only makes sense when $A$ is invertible, and independent columns do not make a non-square matrix invertible.

Counterexample: $A = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $b = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$. The single column is independent, and the least squares solution is $x = (A^{T}A)^{-1}A^{T}b = 0$, but $A^{-1}$ does not exist because $A$ is $2 \times 1$.

If $A$ is square, independent columns do make $A$ invertible, and then $(A^{T}A)^{-1}A^{T}b = A^{-1}(A^{T})^{-1}A^{T}b = A^{-1}b$. So the statement holds only in the square case.
