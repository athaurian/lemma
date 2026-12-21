---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q81"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 21
question_label: "21"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$T : R^{2} \longrightarrow R^{2}, T : (a, b) \mapsto (ab, 2a + b)$'
  - key: "b"
    text: '$T : V \longrightarrow W, T(\mathbf{a}) = 0$'
  - key: "c"
    text: '$T : V \longrightarrow W, T(\mathbf{v}) = -\mathbf{v}$'
  - key: "d"
    text: '$T : R^{2} \longrightarrow R^{3}, T : (a, b) \mapsto (0, a, -a - b)$'
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: c is selected and a is highlighted as the corrected answer."
---

## Problem

Berikut ini yang **bukan** merupakan transformasi linier adalah...

a. $T : R^{2} \longrightarrow R^{2}, T : (a, b) \mapsto (ab, 2a + b)$

b. $T : V \longrightarrow W, T(\mathbf{a}) = 0$

c. $T : V \longrightarrow W, T(\mathbf{v}) = -\mathbf{v}$

d. $T : R^{2} \longrightarrow R^{3}, T : (a, b) \mapsto (0, a, -a - b)$

## Hint

A linear map sends $(a, b)$ to expressions of degree one, with no products of the coordinates.

## Solution

- a. is not linear: the first component $ab$ is a product. For example $T((1,0) + (0,1)) = T(1,1) = (1,3)$, while $T(1,0) + T(0,1) = (0,2) + (0,1) = (0,3)$.
- b. is the zero map, linear.
- c. is linear: $T(\mathbf{u} + c\mathbf{v}) = -(\mathbf{u} + c\mathbf{v}) = T\mathbf{u} + cT\mathbf{v}$.
- d. is linear: each component is a linear combination of $a$ and $b$.

The answer is **a**.
