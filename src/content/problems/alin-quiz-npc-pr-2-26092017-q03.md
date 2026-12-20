---
id: "alin-quiz-npc-pr-2-26092017-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 2 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-2-26092017"
question_number: 3
question_label: "A.3"
points: 3
language: "id"
topics:
  - "determinants"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 2_26092017.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The paper prints neither an academic year nor a term; only the deadline (Rabu, 4 Oktober 2017) appears, so both fields are Unknown."
---

## Problem

A. Jawablah dengan Benar/Salah untuk pernyataan-pernyataan berikut ini disertai dengan penjelasan Anda.

3. [3] $A$ adalah matriks persegi dan merupakan matriks koefisien dari SPL homogen $Ax = 0$. SPL homogen tersebut mempunyai solusi trivial saja jika dan hanya jika $\det(A) > 0$.

Penjelasan :

## Hint

A homogeneous system has only the trivial solution exactly when the coefficient matrix is invertible. Try to find a matrix with a negative determinant that is still invertible.

## Solution

**Salah** (false). The correct criterion is: $Ax = 0$ has only the trivial solution if and only if $\det(A) \neq 0$ (that is, $A$ is invertible). The statement replaces $\det(A) \neq 0$ by the stronger condition $\det(A) > 0$.

Counterexample: $A = \begin{bmatrix} -1 \end{bmatrix}$ has $\det(A) = -1 < 0$, yet $-x = 0$ has only the trivial solution $x = 0$. If $\det(A) = 0$, the coefficient matrix is singular and the system has nontrivial solutions as well. The sign of the determinant is irrelevant. Only whether it is zero matters.