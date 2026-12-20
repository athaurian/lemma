---
id: "alin-quiz-npc-kuis-rhkd-q05"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 5
question_label: "5"
points: 5
language: "id"
topics:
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
---

## Problem

Setiap basis ortonormal pasti merupakan himpunan ortogonal.

## Hint

Compare the definitions. What does orthonormal require beyond pairwise orthogonality?

## Solution

The statement is **True**. A set $\{\mathbf{u}_1, \dots, \mathbf{u}_n\}$ is orthonormal when $\langle \mathbf{u}_i, \mathbf{u}_j \rangle = 0$ for $i \neq j$ and $\|\mathbf{u}_i\| = 1$ for every $i$. The first condition is exactly the definition of an orthogonal set, so every orthonormal set, in particular every orthonormal basis, is orthogonal. The converse fails because an orthogonal set need not be normalized.
