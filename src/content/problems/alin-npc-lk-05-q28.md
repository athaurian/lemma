---
id: "alin-npc-lk-05-q28"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05-rhkd"
question_number: 11
question_label: "C5"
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
    text: '$V^{\perp} = \{\boldsymbol{0}\}$'
  - key: "c"
    text: 'Diketahui bahwa $\boldsymbol{u} \in W$ dan $\boldsymbol{u} \in W^{\perp}$, maka $\boldsymbol{u} = \boldsymbol{0}$'
  - key: "d"
    text: '$W \cup W^{\perp} = V$'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK5/LK05_RHKD_Rev01_Nov2025.pdf (p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan ruang vektor V dan subruang W. Berikut ini pernyataan yang BENAR tentang ortogonal komplemen, kecuali...

a. $(W^{\perp})^{\perp} = W$

b. $V^{\perp} = \{\boldsymbol{0}\}$

c. Diketahui bahwa $\boldsymbol{u} \in W$ dan $\boldsymbol{u} \in W^{\perp}$, maka $\boldsymbol{u} = \boldsymbol{0}$

d. $W \cup W^{\perp} = V$

Alasan/penjelasan:

## Hint

Test (d) with $V = \mathbb{R}^{2}$ and $W$ the x-axis. Also recall that $W$ and $W^{\perp}$ are added, not united.

## Solution

- **a. True**, for every subspace $W$ of a finite-dimensional inner product space: $W \subseteq (W^{\perp})^{\perp}$ always, and both sides have the same dimension, $\dim W$, since $\dim W + \dim W^{\perp} = \dim V$.
- **b. True.** If $\boldsymbol{v} \in V^{\perp}$, then $\boldsymbol{v}$ is orthogonal to itself, so $\|\boldsymbol{v}\|^{2} = \langle \boldsymbol{v}, \boldsymbol{v} \rangle = 0$, hence $\boldsymbol{v} = \boldsymbol{0}$.
- **c. True.** If $\boldsymbol{u} \in W$ and $\boldsymbol{u} \in W^{\perp}$, then $\boldsymbol{u}$ is orthogonal to itself, so $\boldsymbol{u} = \boldsymbol{0}$.
- **d. False.** The correct decomposition is the direct sum $W \oplus W^{\perp} = V$, not the union. Take $V = \mathbb{R}^{2}$ and $W$ the x-axis, so $W^{\perp}$ is the y-axis. The vector $(1,1)$ belongs to neither $W$ nor $W^{\perp}$, so it is not in the union.

The exception is **d**.
