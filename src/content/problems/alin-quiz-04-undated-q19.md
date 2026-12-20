---
id: "alin-quiz-04-undated-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 19
question_label: "19"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Jika kolom-kolom $A$ membentuk himpunan yang bebas linear, maka solusi persamaan normalnya dapat diperoleh dengan Aturan Cramer.'
  - key: "b"
    text: 'Persamaan normalnya selalu konsisten dengan solusi tunggal.'
  - key: "c"
    text: 'Jika $A\mathbf{x} = \mathbf{b}$ konsisten, maka sistem normalnya tidak ada.'
  - key: "d"
    text: 'Jika $A$ berordo $m \times n$ maka penyelesaian persamaan normalnya tak hingga banyak.'
correct_choice: "a"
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

Berikut ini pernyataan yang BENAR tentang sistem persamaan normal dari SPL $A\mathbf{x} = \mathbf{b}$ adalah ...

## Hint

The normal system is $A^T A\mathbf{x} = A^T\mathbf{b}$. Think about when $A^T A$ is invertible, and compare the number of equations with the number of unknowns.

## Solution

The normal system of $A\mathbf{x} = \mathbf{b}$ is $A^T A\mathbf{x} = A^T\mathbf{b}$, with the same unknown vector $\mathbf{x} \in R^n$.

- **a.** If the columns of $A$ are linearly independent, then $A^T A$ is invertible and the normal system has the unique solution $\mathbf{x} = (A^T A)^{-1}A^T\mathbf{b}$. Since $\det(A^T A) \neq 0$, Cramer's rule applies to it. **True**.
- **b.** The system is always consistent, because $A^T\mathbf{b} \in Coll(A^T) = Coll(A^TA)$, but the solution is unique only when $A^TA$ is invertible. False as stated.
- **c.** If $A\mathbf{x} = \mathbf{b}$ is consistent with solution $\mathbf{p}$, then $A^T A\mathbf{p} = A^T\mathbf{b}$, so the normal system does have a solution. False.
- **d.** The normal system has $n$ equations and $n$ unknowns. It may have a unique solution or infinitely many, depending on the rank of $A$. False.

The correct statement is **a**.
