---
id: "alin-quiz-npc-kuis-rhkd-q08"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 8
question_label: "8"
points: 5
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
  - "Orthogonal sets are read with the standard pairwise definition, under which the zero vector is allowed."
---

## Problem

Himpunan $\{0, 2x\}$ ortogonal di ruang hasil kali dalam $P^{2}$.

## Hint

Which vector is orthogonal to every vector? Check $\langle 0, 2x \rangle$.

## Solution

The statement is **True**. A set is orthogonal when every pair of distinct members is orthogonal. Here the only pair is $(0, 2x)$, and the zero vector is orthogonal to everything:

$$\langle \mathbf{0}, \mathbf{v} \rangle = \langle \mathbf{0} + \mathbf{0}, \mathbf{v} \rangle = \langle \mathbf{0}, \mathbf{v} \rangle + \langle \mathbf{0}, \mathbf{v} \rangle, \text{ which gives } \langle \mathbf{0}, \mathbf{v} \rangle = 0.$$

So $\{0, 2x\}$ is orthogonal in $P^2$ under any inner product. Texts that reserve the term for sets of nonzero vectors would say otherwise, but the standard pairwise definition allows the zero vector.
