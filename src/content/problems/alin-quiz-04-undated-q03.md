---
id: "alin-quiz-04-undated-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 3
question_label: "3"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Vektor $\mathbf{u}$ ortogonal dengan $\mathbf{a}$, $\mathbf{b}$ dan $\mathbf{c}$, maka $\mathbf{u}$ ortogonal dengan $\mathbf{a} - \mathbf{b} + 2\mathbf{c}$.

## Hint

Use linearity of the inner product in its second slot.

## Solution

By linearity in the second argument,

$$\langle \mathbf{u}, \mathbf{a} - \mathbf{b} + 2\mathbf{c} \rangle = \langle \mathbf{u}, \mathbf{a} \rangle - \langle \mathbf{u}, \mathbf{b} \rangle + 2\langle \mathbf{u}, \mathbf{c} \rangle = 0 - 0 + 0 = 0.$$

So $\mathbf{u}$ is orthogonal to every linear combination of $\mathbf{a}, \mathbf{b}, \mathbf{c}$, in particular to $\mathbf{a} - \mathbf{b} + 2\mathbf{c}$. The statement is **True**.
