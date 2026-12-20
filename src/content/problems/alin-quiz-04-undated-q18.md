---
id: "alin-quiz-04-undated-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 18
question_label: "18"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Diberikan matriks $A$ yang himpunan kolom-kolomnya merupakan basis $Coll(A)$, maka $(A^T A)^{-1}$ terdefinisi.

## Hint

A basis is linearly independent. Show that $A^T A$ is positive definite via $\mathbf{x}^T A^T A \mathbf{x} = \|A\mathbf{x}\|^2$.

## Solution

If the columns of $A$ form a basis of $Coll(A)$, they are linearly independent, so $A\mathbf{x} = \mathbf{0}$ implies $\mathbf{x} = \mathbf{0}$. For every $\mathbf{x} \neq \mathbf{0}$,

$$\mathbf{x}^T (A^T A) \mathbf{x} = (A\mathbf{x})^T (A\mathbf{x}) = \|A\mathbf{x}\|^2 > 0.$$

So $A^TA$ is positive definite, hence invertible, and $(A^TA)^{-1}$ is defined. The statement is **True**.
