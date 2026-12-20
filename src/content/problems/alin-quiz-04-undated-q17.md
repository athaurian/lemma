---
id: "alin-quiz-04-undated-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 17
question_label: "17"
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
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Panjang suatu vektor $\mathbf{u}$ dalam RHKD $V$ adalah konstanta yang unik untuk hasil kali dalam manapun di $V$.

## Hint

Length is defined as $\|\mathbf{u}\| = \sqrt{\langle \mathbf{u}, \mathbf{u} \rangle}$, and the inner product is part of the structure. Compare two inner products on $R^2$.

## Solution

The length depends on the chosen inner product. On $R^2$ take $\mathbf{u} = (1,1)$ and compare the standard product with the weighted one $\langle \mathbf{x}, \mathbf{y} \rangle = 2x_1y_1 + 3x_2y_2$:

- standard: $\|\mathbf{u}\| = \sqrt{1 + 1} = \sqrt{2}$.
- weighted: $\|\mathbf{u}\| = \sqrt{2 + 3} = \sqrt{5}$.

Both are inner products, but the lengths differ, so the length is not a unique constant independent of the inner product. The statement is **False**.
