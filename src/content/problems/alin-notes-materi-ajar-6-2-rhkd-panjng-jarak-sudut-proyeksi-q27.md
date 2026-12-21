---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 27
question_label: "Sifat ortogonal komplemen (isian)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 48-51)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Fill-in slides from pages 48 to 51. Only the first fill-in is written in on page 48, with W as the answer."
  - "Academic year and term are not printed on the slides."
---

## Problem

Lengkapi isian berikut.

1. Jika $W$ subruang rhkd $V$ yang berdimensi hingga, maka $(W^\perp)^\perp = \ldots$
2. $V^\perp = \ldots$
3. $\{0\}^\perp = \ldots$

## Hint

Use the definition $W^\perp = \{\mathbf{v} \mid \langle\mathbf{v}, \mathbf{w}\rangle = 0 \text{ for every } \mathbf{w} \in W\}$ and the fact that in a finite-dimensional inner product space $V = W \oplus W^\perp$.

## Solution

1. $(W^\perp)^\perp = W$. Setiap $\mathbf{w} \in W$ ortogonal dengan semua vektor di $W^\perp$, jadi $W \subseteq (W^\perp)^\perp$. Untuk $V$ berdimensi hingga, $\dim(W^\perp)^\perp = \dim V - \dim W^\perp = \dim V - (\dim V - \dim W) = \dim W$, sehingga kedua ruang sama.

2. $V^\perp = \{\mathbf{0}\}$. Jika $\mathbf{v} \in V^\perp$, maka $\mathbf{v}$ ortogonal dengan setiap vektor $V$, termasuk dirinya sendiri, sehingga $\langle\mathbf{v}, \mathbf{v}\rangle = 0$ dan $\mathbf{v} = \mathbf{0}$.

3. $\{0\}^\perp = V$. Setiap $\mathbf{v} \in V$ memenuhi $\langle\mathbf{v}, \mathbf{0}\rangle = 0$.

Sifat-sifat dasar yang dirangkum pada slide: $W^\perp$ adalah subruang dari $V$, satu-satunya vektor yang berada di $W$ dan $W^\perp$ adalah $\mathbf{0}$, komplemen ortogonal dari $W^\perp$ adalah $W$, dan $V^\perp = \{\mathbf{0}\}$.
