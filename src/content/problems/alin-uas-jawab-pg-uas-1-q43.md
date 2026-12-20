---
id: "alin-uas-jawab-pg-uas-1-q43"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 43
question_label: "43"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$(W^\\perp)^\\perp = W$"
  - key: "b"
    text: "$V^\\perp = \\{\\mathbf{0}\\}$"
  - key: "c"
    text: "Diketahui bahwa $u \\in W$ dan $u \\in W^\\perp$, maka $u = \\mathbf{0}$"
  - key: "d"
    text: "$W \\cup W^\\perp = V$"
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 14)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 14)"
has_diagram: false
---

## Problem

Diberikan ruang vektor $V$ dan subruang $W$. Berikut ini pernyataan yang BENAR tentang orthogonal komplemen, **kecuali**...

a. $(W^\perp)^\perp = W$

b. $V^\perp = \{\mathbf{0}\}$

c. Diketahui bahwa $u \in W$ dan $u \in W^\perp$, maka $u = \mathbf{0}$

d. $W \cup W^\perp = V$

## Hint

Every vector splits as $\mathbf{w} + \mathbf{w}^\perp$, but most vectors are in neither $W$ nor $W^\perp$.

## Solution

The answer is **d**. For $V = R^2$ and $W = \operatorname{Span}\{(1,0)\}$, the vector $(1,1)$ lies in neither $W$ nor $W^\perp$, so the union is not $V$. The other statements are true in finite dimension: $(W^\perp)^\perp = W$ (a), $V^\perp = \{\mathbf{0}\}$ (b), and $W \cap W^\perp = \{\mathbf{0}\}$ (c).

## Rubric Notes

Source markings: **d** is highlighted and also saved.
