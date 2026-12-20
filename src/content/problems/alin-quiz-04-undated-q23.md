---
id: "alin-quiz-04-undated-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 23
question_label: "23"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\sqrt{212}$'
  - key: "b"
    text: '$\sqrt{188}$'
  - key: "c"
    text: '$\sqrt{42}$'
  - key: "d"
    text: '$\sqrt{28}$'
correct_choice: "a"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-04-undated-q23.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Jika $\|\mathbf{v}\| = 2$, $\|\mathbf{w}\| = 7$, dan $\langle \mathbf{v}, \mathbf{w} \rangle = -3$, maka $\|2\mathbf{w} - \mathbf{v}\| = ...$

## Hint

Expand $\|2\mathbf{w} - \mathbf{v}\|^2$ as an inner product and use the given values.

## Solution

$$\|2\mathbf{w} - \mathbf{v}\|^2 = 4\|\mathbf{w}\|^2 - 4\langle \mathbf{w}, \mathbf{v} \rangle + \|\mathbf{v}\|^2 = 4 \cdot 49 - 4(-3) + 4 = 196 + 12 + 4 = 212.$$

Therefore $\|2\mathbf{w} - \mathbf{v}\| = \sqrt{212}$, which is **a**.
