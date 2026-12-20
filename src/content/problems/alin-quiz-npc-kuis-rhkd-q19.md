---
id: "alin-quiz-npc-kuis-rhkd-q19"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 19
question_label: "19"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
---

## Problem

$W$ subruang dari ruang hasil kali dalam $V$, maka $(W^{\perp})^{\perp} = W$.

## Hint

One inclusion is automatic. For the other, compare dimensions in the finite-dimensional case.

## Solution

The statement is **True** for finite-dimensional $V$, which is the setting of the course. The inclusion $W \subseteq (W^{\perp})^{\perp}$ is always true, because a vector of $W$ is orthogonal to every vector of $W^{\perp}$. If $V$ is finite-dimensional then $V = W \oplus W^{\perp}$, so

$$\dim W + \dim W^{\perp} = \dim V = \dim W^{\perp} + \dim (W^{\perp})^{\perp},$$

hence $\dim (W^{\perp})^{\perp} = \dim W$. A containment between spaces of equal finite dimension is an equality. In a general infinite-dimensional inner product space $(W^{\perp})^{\perp}$ is the closure of $W$, so the statement can fail for a subspace that is not closed.
