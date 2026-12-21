---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q103"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 43
question_label: "43"
points: 1
language: "id"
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
    text: 'Diketahui bahwa $\mathbf{u} \in W$ dan $\mathbf{u} \in W^{\perp}$, maka $\mathbf{u} = 0$'
  - key: "d"
    text: '$W \cup W^{\perp} = V$'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 34)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: d is selected and highlighted."
---

## Problem

Diberikan ruang vektor $V$ dan subruang $W$. Berikut ini pernyataan yang BENAR tentang orthogonal komplemen, **kecuali**...

a. $(W^{\perp})^{\perp} = W$

b. $V^{\perp} = \{0\}$

c. Diketahui bahwa $\mathbf{u} \in W$ dan $\mathbf{u} \in W^{\perp}$, maka $\mathbf{u} = 0$

d. $W \cup W^{\perp} = V$

## Hint

The orthogonal complement is defined with a direct sum $W \oplus W^{\perp} = V$, not a union.

## Solution

Assume $\dim V < \infty$.

- a. is true: $V = W \oplus W^{\perp}$ implies $(W^{\perp})^{\perp} = W$.
- b. is true: if $\mathbf{v} \in V^{\perp}$ then $\mathbf{v}$ is orthogonal to itself, so $\mathbf{v} = 0$.
- c. is true: $\mathbf{u} \in W \cap W^{\perp}$ gives $\langle \mathbf{u}, \mathbf{u} \rangle = 0$, hence $\mathbf{u} = 0$.
- d. is false in general: in $R^{2}$ with $W$ the $x$-axis, $W^{\perp}$ is the $y$-axis and $(1,1)$ belongs to neither. A union of two subspaces is not even a subspace unless one contains the other.

The answer is **d**.
