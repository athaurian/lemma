---
id: "alin-quiz-npc-kuis-rhkd-q02"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 2
question_label: "2"
points: 5
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
---

## Problem

Untuk setiap ruang hasil kali dalam $V$ berlaku: $V^{\perp} = \{\mathbf{0}\}$

## Hint

A vector in $V^{\perp}$ is orthogonal to every vector of $V$, including itself.

## Solution

The statement is **True**. By definition

$$V^{\perp} = \{\mathbf{x} \in V : \langle \mathbf{x}, \mathbf{v} \rangle = 0 \text{ for every } \mathbf{v} \in V\}.$$

If $\mathbf{x} \in V^{\perp}$, choosing $\mathbf{v} = \mathbf{x}$ gives $\langle \mathbf{x}, \mathbf{x} \rangle = 0$, and positive definiteness forces $\mathbf{x} = \mathbf{0}$. Conversely $\langle \mathbf{0}, \mathbf{v} \rangle = 0$ for every $\mathbf{v}$, so $\mathbf{0} \in V^{\perp}$. Hence $V^{\perp} = \{\mathbf{0}\}$.
