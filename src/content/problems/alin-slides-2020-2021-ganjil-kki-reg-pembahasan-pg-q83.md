---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q83"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 23
question_label: "23"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$(1/\sqrt{2}, 1/\sqrt{2})$'
  - key: "b"
    text: '$(\sqrt{2}, 1/\sqrt{2})$'
  - key: "c"
    text: '$(1, 0)$'
  - key: "d"
    text: '$(-1, -1)$'
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: a is selected and highlighted."
---

## Problem

Berikut ini vektor satuan yang ortogonal dengan $(-1, 1)$ adalah...

a. $(1/\sqrt{2}, 1/\sqrt{2})$

b. $(\sqrt{2}, 1/\sqrt{2})$

c. $(1, 0)$

d. $(-1, -1)$

## Hint

Orthogonality to $(-1,1)$ forces equal coordinates, and a unit vector has length 1.

## Solution

Let $u = (x, y)$. Orthogonality to $(-1, 1)$ gives $-x + y = 0$, so $y = x$. Unit length gives $2x^{2} = 1$, hence $x = y = \pm 1/\sqrt{2}$.

- a. is orthogonal with length 1.
- b. is not orthogonal: $-\sqrt{2} + 1/\sqrt{2} \neq 0$.
- c. is not orthogonal: $-1 \neq 0$.
- d. is orthogonal but has length $\sqrt{2}$, not 1.

The answer is **a**.
