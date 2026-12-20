---
id: "alin-quiz-04-undated-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 9
question_label: "9"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Untuk setiap skalar $k$ dan vektor $\mathbf{a}, \mathbf{b}, \mathbf{c}, \mathbf{d}$ di ruang hasil kali dalam berlaku $\langle \mathbf{a}, \mathbf{b} + \mathbf{c} - k\mathbf{d} \rangle = \langle \mathbf{a}, \mathbf{b} \rangle + \langle \mathbf{a}, \mathbf{c} \rangle - k\langle \mathbf{d}, \mathbf{a} \rangle$.

## Hint

Expand the left side with additivity and homogeneity in the second slot, then use symmetry on the last term.

## Solution

By additivity and homogeneity in the second argument,

$$\langle \mathbf{a}, \mathbf{b} + \mathbf{c} - k\mathbf{d} \rangle = \langle \mathbf{a}, \mathbf{b} \rangle + \langle \mathbf{a}, \mathbf{c} \rangle - k\langle \mathbf{a}, \mathbf{d} \rangle.$$

Symmetry gives $\langle \mathbf{a}, \mathbf{d} \rangle = \langle \mathbf{d}, \mathbf{a} \rangle$, so the right-hand side equals $\langle \mathbf{a}, \mathbf{b} \rangle + \langle \mathbf{a}, \mathbf{c} \rangle - k\langle \mathbf{d}, \mathbf{a} \rangle$. The identity is **True**.
