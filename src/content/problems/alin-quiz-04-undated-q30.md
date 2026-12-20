---
id: "alin-quiz-04-undated-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 30
question_label: "30"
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

Jika $\mathbf{b}$ merupakan kombinasi linear kolom-kolom $A$, maka SPL $A\mathbf{x} = \mathbf{b}$ sama dengan solusi kuadrat terkecilnya.

## Hint

If $\mathbf{b}$ is in the column space, the residual $\|A\mathbf{x} - \mathbf{b}\|$ can reach $0$. What is the smallest possible value of a norm?

## Solution

If $\mathbf{b} \in Coll(A)$, the system $A\mathbf{x} = \mathbf{b}$ is consistent. For any solution $\mathbf{x}$,

$$\|A\mathbf{x} - \mathbf{b}\| = 0,$$

and a norm is never negative, so this is the minimum possible residual. Hence the least squares solutions are exactly the solutions of $A\mathbf{x} = \mathbf{b}$ (the least squares problem has minimum value $0$). The statement is **True**.
