---
id: "alin-quiz-04-undated-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 27
question_label: "27"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$A^{-1}$ ortogonal'
  - key: "b"
    text: '$Null(A) = R^n$'
  - key: "c"
    text: '$\det(A^2) = 1$'
  - key: "d"
    text: '$A^T A = I$'
correct_choice: "b"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Berikut ini BUKAN sifat matriks orthogonal $A_{n \times n}$ adalah ...

## Hint

An orthogonal matrix is invertible. What does that say about its null space?

## Solution

For an orthogonal matrix $A$: $A^T A = I$, so $A$ is invertible with $A^{-1} = A^T$.

- **a.** True: $(A^{-1})^T A^{-1} = A A^T = I$, so $A^{-1}$ is orthogonal.
- **c.** True: $\det(A)^2 = \det(A^T A) = \det I = 1$, hence $\det(A^2) = 1$.
- **d.** True: this is the definition.
- **b.** False: an invertible matrix satisfies $Null(A) = \{\mathbf{0}\}$, not $R^n$ (for $n \ge 1$).

The non-property is **b**.
