---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 23
question_label: "Latihan 3.3"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 43)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The answers are printed on the same slide. No rubric file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

1. Jika $V$ adalah ruang hasil kali dalam. Tentukan komplemen ortogonal dari $\{0\}$
2. Jika $V$ ruang hasil kali dalam, dan $W$ adalah subruang dari $V$. Jika $W = W^\perp$. Apa kesimpulan Anda?
3. $W$ adalah garis $y = -x$ pada sistem koordinat bidang $R^2$. Tentukan $W^\perp$
4. Jika $W$ adalah bidang-$yz$ pada sistem koordinat ruang $R^3$. Tentukan $W^\perp$

## Hint

Use $W^\perp = \{\mathbf{v} \mid \langle\mathbf{v}, \mathbf{w}\rangle = 0 \text{ for every } \mathbf{w} \in W\}$. For item 2, test what $W = W^\perp$ says about a vector that lies in both.

## Solution

1. $\{0\}^\perp = V$, karena setiap vektor $\mathbf{v}$ memenuhi $\langle\mathbf{v}, \mathbf{0}\rangle = 0$.

2. Kesimpulannya $V = \{0\}$. Jika $\mathbf{w} \in W = W^\perp$, maka $\mathbf{w}$ ortogonal terhadap dirinya sendiri, $\langle\mathbf{w}, \mathbf{w}\rangle = 0$, sehingga $\mathbf{w} = \mathbf{0}$. Jadi $W = \{\mathbf{0}\}$, lalu $W^\perp = \{\mathbf{0}\}^\perp = V$. Karena $W = W^\perp$, diperoleh $V = \{\mathbf{0}\}$.

3. $W$ adalah garis $y = -x$, dibangkitkan oleh $(1,-1)$. Vektor $(x,y)$ ada di $W^\perp$ jika
   $$x\cdot 1 + y\cdot(-1) = x - y = 0,$$
   yaitu $y = x$. Jadi $W^\perp$ adalah garis $y = x$.

4. $W$ adalah bidang-$yz$, himpunan $(0,y,z)$. Vektor $(x,y,z)$ ada di $W^\perp$ jika
   $$x\cdot 0 + y\cdot y' + z\cdot z' = 0$$
   untuk setiap $y', z'$, yang hanya mungkin jika $y = 0$ dan $z = 0$. Jadi $W^\perp$ adalah sumbu-$x$, $\{(x,0,0) \mid x \in R\}$.
