---
id: "alin-quiz-04-undated-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 33
question_label: "33"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Setiap basis merupakan himpunan yang orthogonal.

## Hint

Orthogonality is an extra condition. Try the standard basis together with one non-perpendicular vector.

## Solution

A basis only needs to be linearly independent and spanning. Orthogonality is not required.

Counterexample: $\{(1,0), (1,1)\}$ is a basis of $R^2$, but $\langle (1,0), (1,1) \rangle = 1 \neq 0$. So a basis need not be orthogonal, and the statement is **False**.
