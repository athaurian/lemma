---
id: "alin-npc-lk-08-q06"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 7-8)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 7-8)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

a. Misalkan $T : V \to W$ adalah suatu transformasi linear maka tunjukanlah bahwa

i. $T(\mathbf{0}) = \mathbf{0}$

ii. $T(-\mathbf{v}) = -T(\mathbf{v})$ untuk sembarang $\mathbf{v} \in V$

iii. $T(\mathbf{u} - \mathbf{v}) = T(\mathbf{u}) - T(\mathbf{v})$ untuk sembarang $\mathbf{u}, \mathbf{v} \in V$

b. Jika $\mathbf{w} = \mathbf{0}$, $T(\mathbf{w}) = \mathbf{w}$

## Hint

Use the linearity conditions and the vector-space axioms: write $\mathbf{0} = \mathbf{0} + \mathbf{0}$, $-\mathbf{v} = (-1)\mathbf{v}$, and $\mathbf{u} - \mathbf{v} = \mathbf{u} + (-1)\mathbf{v}$.

## Solution

a. i. Since $\mathbf{0} = \mathbf{0} + \mathbf{0}$,

$$T(\mathbf{0}) = T(\mathbf{0} + \mathbf{0}) = T(\mathbf{0}) + T(\mathbf{0}),$$

and subtracting $T(\mathbf{0})$ from both sides gives $T(\mathbf{0}) = \mathbf{0}$. Alternatively, $\mathbf{0} = 0\mathbf{0}$ gives $T(\mathbf{0}) = 0T(\mathbf{0}) = \mathbf{0}$.

ii. For any $\mathbf{v} \in V$,

$$T(-\mathbf{v}) = T((-1)\mathbf{v}) = (-1)T(\mathbf{v}) = -T(\mathbf{v}).$$

iii. For any $\mathbf{u}, \mathbf{v} \in V$,

$$T(\mathbf{u} - \mathbf{v}) = T(\mathbf{u} + (-1)\mathbf{v}) = T(\mathbf{u}) + (-1)T(\mathbf{v}) = T(\mathbf{u}) - T(\mathbf{v}).$$

b. This is not necessarily true. Take $T : \mathbb{R}^2 \to \mathbb{R}^3$ with $T(x,y) = (x,y,0)$ and $\mathbf{w} = (0,0) \in \mathbb{R}^2$. Then $T(\mathbf{w}) = (0,0,0) \in \mathbb{R}^3$, which is a different object from $\mathbf{w} \in \mathbb{R}^2$, so the equality $T(\mathbf{w}) = \mathbf{w}$ does not make sense unless $V = W$. Only then does $T(\mathbf{0}) = \mathbf{0}$ hold.

## Rubric Notes

Official answer key (Pembahasan LK 8, pp. 7-8), verbatim:

> a. Misalkan $T : V \to W$ adalah suatu transformasi linear maka tunjukanlah bahwa
>
> i. $T(\mathbf{0}) = \mathbf{0}$ Kita bisa nyatakan $\mathbf{0}$ sebagai
>
> $$\mathbf{0} = \mathbf{0} + \mathbf{0}$$
>
> Dengan demikian,
>
> $$T(\mathbf{0}) = T(\mathbf{0} + \mathbf{0})$$
>
> $$T(\mathbf{0}) = T(\mathbf{0}) + T(\mathbf{0})$$
>
> $$T(\mathbf{0}) = \mathbf{0}$$
>
> Kita juga bisa menyatakan $\mathbf{0}$ sebagai
>
> $$\mathbf{0} = 0\mathbf{0}$$
>
> Kita dapatkan
>
> $$T(\mathbf{0}) = T(0\mathbf{0})$$
>
> $$T(\mathbf{0}) = 0T(\mathbf{0})$$
>
> $$T(\mathbf{0}) = \mathbf{0}$$
>
> Terbukti, $T(\mathbf{0}) = \mathbf{0}$ benar
>
> ii. $T(-\mathbf{v}) = -T(\mathbf{v})$ untuk sembarang $\mathbf{v} \in V$
>
> $$T(-\mathbf{v}) = T(-1\mathbf{v}) = -1T(\mathbf{v}) = -T(\mathbf{v})$$
>
> Terbukti, $T(-\mathbf{v}) = -T(\mathbf{v})$ untuk sembarang $\mathbf{v} \in V$ benar
>
> iii. $T(\mathbf{u} - \mathbf{v}) = T(\mathbf{u}) - T(\mathbf{v})$ untuk sembarang $\mathbf{u}, \mathbf{v} \in V$
>
> $$T(\mathbf{u} - \mathbf{v}) = T(\mathbf{u} + (-1)\mathbf{v}) = T(\mathbf{u}) + T((-1)\mathbf{v}) = T(\mathbf{u}) + (-1)T(\mathbf{v}) = T(\mathbf{u}) - T(\mathbf{v})$$
>
> Terbukti, $T(\mathbf{u} - \mathbf{v}) = T(\mathbf{u}) - T(\mathbf{v})$ untuk sembarang $\mathbf{u}, \mathbf{v} \in V$ benar
>
> b. Jika $\mathbf{w} = \mathbf{0}$, $T(\mathbf{w}) = \mathbf{w}$ belum tentu benar. Misalkan $T : \mathbb{R}^2 \to \mathbb{R}^3$. Jika $\mathbf{w} = \mathbf{0}$, $\mathbf{w} \in \mathbb{R}^2$, maka $T(\mathbf{w}) = \mathbf{0}$, $\mathbf{0} \in \mathbb{R}^3$ sehingga pernyataan di soal belum tentu benar.
