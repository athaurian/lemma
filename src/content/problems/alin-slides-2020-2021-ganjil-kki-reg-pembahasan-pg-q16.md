---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q16"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 16
question_label: "16"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$(W^{\perp})^{\perp} = W$'
  - key: "b"
    text: '$V^{\perp} = \{0\}$'
  - key: "c"
    text: '$W \cup W^{\perp} = V$'
  - key: "d"
    text: 'If $\mathbf{u} \in W$ and $\mathbf{u} \in W^{\perp}$, then $\mathbf{u} = 0$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Given vector space $V$ and subspace $W$, the INCORRECT statement about orthogonal complement is...

a. $(W^{\perp})^{\perp} = W$

b. $V^{\perp} = \{0\}$

c. $W \cup W^{\perp} = V$

d. If $\mathbf{u} \in W$ and $\mathbf{u} \in W^{\perp}$, then $\mathbf{u} = 0$

## Hint

The orthogonal complement is defined with a direct sum $W \oplus W^{\perp} = V$, not a union.

## Solution

Assume $\dim V < \infty$.

- a. is true: $V = W \oplus W^{\perp}$ implies $(W^{\perp})^{\perp} = W$.
- b. is true: if $\mathbf{v} \in V^{\perp}$ then $\mathbf{v}$ is orthogonal to itself, so $\langle \mathbf{v}, \mathbf{v} \rangle = 0$ and $\mathbf{v} = 0$.
- d. is true: $\mathbf{u} \in W \cap W^{\perp}$ gives $\langle \mathbf{u}, \mathbf{u} \rangle = 0$, hence $\mathbf{u} = 0$.
- c. is false in general: in $R^{2}$ with $W$ the $x$-axis, $W^{\perp}$ is the $y$-axis and $(1,1)$ belongs to neither. The union of two subspaces is not even a subspace unless one contains the other.

The answer is **c**.

## Rubric Notes

Moodle review: Question 16, Correct, Mark 1.00 out of 1.00. Accepted answer: $W \cup W^{\perp} = V$. The discussion writes $W \cap W^{\perp} = 0$.
