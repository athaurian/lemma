---
id: "alin-quiz-04-undated-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 35
question_label: "35"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-04-undated-q35.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Diberikan polinomial $[\mathbf{a}]_B = (1, 2, 1, 3)$ di $P^3$ dengan basis $B = \{2, 3x, 1 + x^2, 3x^3\}$. Maka $\mathbf{a} = a(x) = 3 + 6x + x^2 + 9x^3$.

## Hint

Recombine the basis polynomials with the given coordinates as weights.

## Solution

$$a(x) = 1 \cdot 2 + 2 \cdot 3x + 1 \cdot (1 + x^2) + 3 \cdot 3x^3 = 2 + 6x + 1 + x^2 + 9x^3 = 3 + 6x + x^2 + 9x^3.$$

This matches the printed polynomial, so the statement is **True**.
