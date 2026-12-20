---
id: "alin-quiz-04-undated-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 32
question_label: "32"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Kita dapat mendefinisikan bermacam fungsi HKD $\langle \mathbf{u}, \mathbf{v} \rangle$ di ruang vektor $V$. Apapun definisi HKD tersebut, pasti berlaku $\langle \mathbf{0}, \mathbf{u} \rangle = 0$ untuk semua $\mathbf{u}$ di $V$.

## Hint

Use additivity in the first slot on $\mathbf{0} = \mathbf{0} + \mathbf{0}$.

## Solution

For any inner product and any $\mathbf{u}$,

$$\langle \mathbf{0}, \mathbf{u} \rangle = \langle \mathbf{0} + \mathbf{0}, \mathbf{u} \rangle = \langle \mathbf{0}, \mathbf{u} \rangle + \langle \mathbf{0}, \mathbf{u} \rangle.$$

Subtracting $\langle \mathbf{0}, \mathbf{u} \rangle$ from both sides gives $\langle \mathbf{0}, \mathbf{u} \rangle = 0$. This uses only the axioms, so it holds for every inner product. The statement is **True**.
