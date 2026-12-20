---
id: "alin-quiz-04-undated-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 6
question_label: "6"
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
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

$A$ dan $B$ adalah sembarang vektor di $M^{3 \times 3}$. Maka $\langle A, B \rangle = \det(AB)$ merupakan hasil kali dalam.

## Hint

Test positive definiteness on a nonzero singular matrix.

## Solution

Take $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix} \neq O$. Then $\det(A^2) = 0$, so $\langle A, A \rangle = 0$ while $A \neq O$: positive definiteness fails. (Det is also not additive, $\det(A + C) \neq \det A + \det C$ in general, so linearity fails too.)

Hence $\det(AB)$ is not an inner product, and the statement is **False**.
