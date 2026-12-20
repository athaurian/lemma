---
id: "alin-quiz-04-undated-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 36
question_label: "36"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 3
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Suatu matriks $A_{m \times n}$ memiliki $rank(A) = n$. Jika $\mathbf{b}$ orthogonal terhadap $Coll(A)$, maka sistem normal dari SPL $A\mathbf{x} = \mathbf{b}$ adalah $A^T A\mathbf{x} = 0$.

## Hint

The normal system is $A^T A\mathbf{x} = A^T\mathbf{b}$. Rewrite $A^T\mathbf{b}$ as a dot product with the columns of $A$.

## Solution

The normal system of $A\mathbf{x} = \mathbf{b}$ is $A^T A\mathbf{x} = A^T\mathbf{b}$. If $\mathbf{b} \perp Coll(A)$, then $\mathbf{b}$ is orthogonal to every column of $A$, so $A^T\mathbf{b} = \mathbf{0}$ and the normal system becomes

$$A^T A\mathbf{x} = \mathbf{0}.$$

(In addition, $rank(A) = n$ makes $A^TA$ invertible, so its only solution is $\mathbf{x} = \mathbf{0}$.) The statement is **True**.
