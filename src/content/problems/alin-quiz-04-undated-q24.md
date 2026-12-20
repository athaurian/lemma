---
id: "alin-quiz-04-undated-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 24
question_label: "24"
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
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-04-undated-q24.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Vektor $4 + 2x + x^2$ dan $-2 + x + x^2$ ortogonal di ruang hasil kali dalam $P^2$ dengan hasil kali dalam $\langle \mathbf{p}, \mathbf{q} \rangle = p_0q_0 + 2p_1q_1 + 4p_2q_2$ untuk $\mathbf{p} = p_0 + p_1x + p_2x^2$ dan $\mathbf{q} = q_0 + q_1x + q_2x^2$.

## Hint

Read off the coefficient triples and substitute them into the weighted inner product.

## Solution

For $\mathbf{p} = 4 + 2x + x^2$ we have $(p_0,p_1,p_2) = (4,2,1)$, and for $\mathbf{q} = -2 + x + x^2$ we have $(q_0,q_1,q_2) = (-2,1,1)$. Then

$$\langle \mathbf{p}, \mathbf{q} \rangle = 4(-2) + 2 \cdot 2 \cdot 1 + 4 \cdot 1 \cdot 1 = -8 + 4 + 4 = 0.$$

The vectors are orthogonal, so the statement is **True**.
