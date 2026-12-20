---
id: "alin-quiz-04-undated-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 20
question_label: "20"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: 'Sistem normal dan SPL $A\mathbf{x} = \mathbf{b}$ mempunyai unknown yang sama.'
  - key: "b"
    text: 'Sistem persamaan normalnya adalah $A^T A\mathbf{x} = A^T\mathbf{b}$.'
  - key: "c"
    text: 'Jika $A\mathbf{x} = \mathbf{b}$ konsisten dengan solusi $\mathbf{p}$, dan $\mathbf{q}$ adalah solusi kuadrat terkecil, maka $\mathbf{p} - 2\mathbf{q} = -\mathbf{p}$.'
  - key: "d"
    text: 'Sistem normal terdiri atas $m$ persamaan dan $n$ unknown.'
correct_choice: "d"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

$A$ matriks berordo $m \times n$ yang merupakan matriks koefisien SPL $A\mathbf{x} = \mathbf{b}$. Berikut ini pernyataan mengenai sistem normal yang SALAH adalah...

## Hint

Count the rows of $A^T A$. Also remember that when $A^TA$ is invertible the least squares solution is unique.

## Solution

The normal system is $A^T A\mathbf{x} = A^T\mathbf{b}$, where $A^TA$ is $n \times n$.

- **a.** True: both systems have the unknown $\mathbf{x} \in R^n$.
- **b.** True: this is the definition of the normal system.
- **c.** If $\mathbf{p}$ solves $A\mathbf{x} = \mathbf{b}$, it also solves the normal system. When $A^TA$ is invertible the least squares solution $\mathbf{q}$ is unique, so $\mathbf{q} = \mathbf{p}$ and $\mathbf{p} - 2\mathbf{q} = -\mathbf{p}$. Without uniqueness, $\mathbf{q}$ could differ from $\mathbf{p}$, so the identity is only guaranteed under that implicit assumption.
- **d.** False: $A^TA$ has $n$ rows, so the normal system consists of $n$ equations and $n$ unknowns, not $m$ equations.

The wrong statement is **d**.
