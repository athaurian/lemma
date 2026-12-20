---
id: "alin-quiz-npc-asis-pra-uts-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 10
question_label: "7"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
  - 'The first proof on the slide concludes $B = O$ from $\det(B) = 0$, which is not valid. The second proof, multiplying by $A^{-1}$, is correct.'
---

## Problem

Jika $A$ non-singular dan $AB = O$ (matriks nol) maka $B = O$

## Hint

A nonsingular matrix has an inverse. Multiply the equation by it.

## Solution

Since $A$ is nonsingular, $A^{-1}$ exists. Multiply $AB = O$ on the left by $A^{-1}$:

$$A^{-1}(AB) = A^{-1}O \implies (A^{-1}A)B = O \implies B = O.$$

Equivalently, every column of $B$ lies in the null space of $A$, and an invertible matrix has null space $\{0\}$. Hence the statement is **BENAR** (conformable $A$ and $B$ assumed, as usual).

## Rubric Notes

Official answer (printed on the slide): BENAR.
