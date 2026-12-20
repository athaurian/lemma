---
id: "alin-quiz-04-undated-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 14
question_label: "14"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Setiap himpunan ortonormal pasti bebas linear.

## Hint

Suppose $\sum c_i \mathbf{u}_i = \mathbf{0}$ and take the inner product with one $\mathbf{u}_j$.

## Solution

Let $\{\mathbf{u}_1, \dots, \mathbf{u}_k\}$ be orthonormal and suppose $\sum_i c_i \mathbf{u}_i = \mathbf{0}$. For a fixed $j$,

$$c_j = c_j \langle \mathbf{u}_j, \mathbf{u}_j \rangle = \left\langle \mathbf{u}_j, \sum_i c_i \mathbf{u}_i \right\rangle = \langle \mathbf{u}_j, \mathbf{0} \rangle = 0,$$

because $\langle \mathbf{u}_j, \mathbf{u}_i \rangle = 0$ for $i \neq j$. Every coefficient is zero, so the set is linearly independent. The statement is **True**.
