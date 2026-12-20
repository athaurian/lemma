---
id: "alin-quiz-04-undated-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 29
question_label: "29"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Solusi kuadrat terkecil $\mathbf{y}$ adalah solusi kuadrat terkecil dari SPL $A\mathbf{x} = \mathbf{b}$ yang dapat diperoleh dengan rumus: $\mathbf{y} = (A^T A)^{-1} A^T \mathbf{b}$.

## Hint

Minimize $\|A\mathbf{x} - \mathbf{b}\|^2$ by setting its gradient to zero, and see where the normal equations lead.

## Solution

The least squares problem minimizes

$$f(\mathbf{x}) = \|A\mathbf{x} - \mathbf{b}\|^2 = \mathbf{x}^T A^T A \mathbf{x} - 2\mathbf{x}^T A^T \mathbf{b} + \mathbf{b}^T \mathbf{b}.$$

Its gradient is $2A^T A\mathbf{x} - 2A^T\mathbf{b}$, so the minimizers solve the normal system $A^T A\mathbf{x} = A^T\mathbf{b}$. When $A^T A$ is invertible (equivalently, the columns of $A$ are linearly independent),

$$\mathbf{y} = (A^T A)^{-1} A^T \mathbf{b}$$

is the unique least squares solution. The formula requires that inverse to exist. Under that condition the statement is **True**.
