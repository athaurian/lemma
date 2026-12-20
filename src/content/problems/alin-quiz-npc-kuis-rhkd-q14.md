---
id: "alin-quiz-npc-kuis-rhkd-q14"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 14
question_label: "14"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
---

## Problem

Diberikan ruang hasil kali dalam $V$, maka berlaku $|\mathbf{a}|^{2} = \langle \mathbf{a}, \mathbf{a} \rangle$ untuk setiap vektor $\mathbf{a}$ di $V$.

## Hint

Recall how the length of a vector is defined from the inner product.

## Solution

The statement is **True**. The length (norm) of a vector is defined by $\|\mathbf{a}\| = \sqrt{\langle \mathbf{a}, \mathbf{a} \rangle}$, which makes sense because $\langle \mathbf{a}, \mathbf{a} \rangle \ge 0$ by positive definiteness. Squaring gives

$$\|\mathbf{a}\|^2 = \langle \mathbf{a}, \mathbf{a} \rangle,$$

and the printed notation $|\mathbf{a}|$ denotes the same length. So the identity holds for every vector of $V$.
