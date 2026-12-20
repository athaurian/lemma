---
id: "alin-quiz-npc-kuis-rhkd-q13"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 13
question_label: "13"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
  - "The statement repeats Question 10."
---

## Problem

Setiap ruang vektor berdimensi hingga mempunyai basis ortonormal.

## Hint

Start from any basis and apply the Gram-Schmidt process.

## Solution

The statement is **True**. Let $V$ be a finite-dimensional inner product space with a basis $\{\mathbf{v}_1, \dots, \mathbf{v}_n\}$. The Gram-Schmidt process produces an orthogonal basis:

$$\mathbf{u}_1 = \mathbf{v}_1, \qquad \mathbf{u}_k = \mathbf{v}_k - \sum_{i=1}^{k-1} \frac{\langle \mathbf{v}_k, \mathbf{u}_i \rangle}{\langle \mathbf{u}_i, \mathbf{u}_i \rangle}\, \mathbf{u}_i \quad (k = 2, \dots, n).$$

No $\mathbf{u}_k$ is zero, because $\mathbf{v}_k$ is not in the span of $\mathbf{v}_1, \dots, \mathbf{v}_{k-1}$. Normalizing, $\mathbf{e}_k = \mathbf{u}_k / \|\mathbf{u}_k\|$, gives an orthonormal basis of $V$.
