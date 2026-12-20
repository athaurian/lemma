---
id: "alin-quiz-npc-kuis-rhkd-q03"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 3
question_label: "3"
points: 5
language: "id"
topics:
  - "vector-spaces"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
---

## Problem

Jika $\mathbf{x}$ berada di ruang $\operatorname{nul}(A)$ dan $\operatorname{Row}(A)$, maka $\mathbf{x} = \mathbf{0}$.

## Hint

$A\mathbf{x}$ is built from the dot products of $\mathbf{x}$ with the rows of $A$. What does $\mathbf{x} \in \operatorname{Row}(A)$ then say about $\langle \mathbf{x}, \mathbf{x} \rangle$?

## Solution

The statement is **True**. The entries of $A\mathbf{x}$ are exactly the dot products of $\mathbf{x}$ with the rows of $A$, so $\mathbf{x} \in \operatorname{nul}(A)$ means that $\mathbf{x}$ is orthogonal to every row of $A$, that is, $\mathbf{x} \perp \operatorname{Row}(A)$.

If in addition $\mathbf{x} \in \operatorname{Row}(A)$, then $\mathbf{x}$ is orthogonal to itself, so $\langle \mathbf{x}, \mathbf{x} \rangle = 0$. Positive definiteness forces $\mathbf{x} = \mathbf{0}$.
