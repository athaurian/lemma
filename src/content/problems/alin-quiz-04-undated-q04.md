---
id: "alin-quiz-04-undated-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 4
question_label: "4"
points: 1
language: "id"
topics:
  - "vector-spaces"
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

$A, B, C$ adalah subruang dari $V$, maka $A \cap B \cap C \cap A^{\perp} = \{\mathbf{0}\}$

## Hint

The intersection is contained in $A \cap A^{\perp}$. What can a vector that is both in a subspace and in its orthogonal complement be?

## Solution

Let $\mathbf{x} \in A \cap B \cap C \cap A^{\perp}$. In particular $\mathbf{x} \in A$ and $\mathbf{x} \in A^{\perp}$, so $\langle \mathbf{x}, \mathbf{x} \rangle = 0$, which by positive definiteness gives $\mathbf{x} = \mathbf{0}$.

Conversely $\mathbf{0}$ lies in every subspace, so it lies in the intersection. Hence $A \cap B \cap C \cap A^{\perp} = \{\mathbf{0}\}$, and the statement is **True**.
