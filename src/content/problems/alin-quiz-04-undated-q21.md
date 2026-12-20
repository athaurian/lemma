---
id: "alin-quiz-04-undated-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 21
question_label: "21"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

$\mathbf{v}$ adalah solusi SPL $A^T\mathbf{x} = \mathbf{0}$, maka $\mathbf{v} \cdot \mathbf{u} = 0$ untuk setiap vektor $\mathbf{u}$ di $Coll(A)$.

## Hint

Rewrite $\mathbf{u} = A\mathbf{x}$ and move $A^T$ to the other side of the dot product.

## Solution

Every $\mathbf{u} \in Coll(A)$ is $\mathbf{u} = A\mathbf{x}$ for some $\mathbf{x}$. If $\mathbf{v}$ solves $A^T\mathbf{v} = \mathbf{0}$, then

$$\mathbf{v} \cdot \mathbf{u} = \mathbf{v}^T A\mathbf{x} = (A^T\mathbf{v})^T\mathbf{x} = \mathbf{0}^T\mathbf{x} = 0.$$

This says $Null(A^T) = Coll(A)^{\perp}$, so the statement is **True**.
