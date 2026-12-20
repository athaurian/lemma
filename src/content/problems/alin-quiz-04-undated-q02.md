---
id: "alin-quiz-04-undated-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 2
question_label: "2"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$W \cup W^{\perp} = R^3$'
  - key: "b"
    text: '$(W^{\perp})^{\perp} = W$'
  - key: "c"
    text: '$(R^3)^{\perp} = \{\mathbf{0}\}$'
  - key: "d"
    text: '$W^{\perp}$ adalah subruang terdiri atas semua vektor pada bidang-$XY$'
correct_choice: "a"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Diberikan ruang vektor $R^3$ dan subruang $W$ terdiri atas semua vektor pada sumbu-$z$. Berikut ini pernyataan yang SALAH...

## Hint

Identify $W$ and $W^{\perp}$ concretely: the $z$-axis and the $XY$-plane. Then test each statement, especially the one involving a union.

## Solution

$W = \{(0,0,t) : t \in R\}$ is the $z$-axis, so $W^{\perp} = \{(x,y,0)\} = $ the $XY$-plane.

- $(W^{\perp})^{\perp} = W$ holds, because orthogonal complement is an involution on subspaces of a finite-dimensional inner product space.
- $(R^3)^{\perp} = \{\mathbf{0}\}$ holds: a vector orthogonal to every vector is orthogonal to itself, hence is zero.
- "$W^{\perp}$ is the $XY$-plane" is exactly what we just computed.
- $W \cup W^{\perp}$: the vector $(1,0,1)$ is neither on the $z$-axis nor in the $XY$-plane, so the union is not all of $R^3$. In fact every vector is a *sum* $w + w^{\perp}$, but that says nothing about the union.

The false statement is **a**.
