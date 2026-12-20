---
id: "alin-quiz-04-undated-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 28
question_label: "28"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Jika $A^T A$ adalah matriks yang memiliki invers, maka $\det(A)$ tidak sama dengan nol.

## Hint

Use multiplicativity of the determinant: $\det(A^T A) = \det(A^T)\det(A)$.

## Solution

If $A$ is $n \times n$, then

$$\det(A^T A) = \det(A^T)\det(A) = \det(A)^2.$$

$A^T A$ being invertible means $\det(A^TA) \neq 0$, hence $\det(A)^2 \neq 0$ and $\det(A) \neq 0$. The statement is **True**.
