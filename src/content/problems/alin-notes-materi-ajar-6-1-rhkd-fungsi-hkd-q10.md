---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 10
question_label: "Contoh hkd di Rn: hasil kali titik"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 32)"
rubric_files: []
has_diagram: false
---

## Problem

Misalkan $\mathbf{u}$ dan $\mathbf{v}$ dua vektor di $R^3$, didefinisikan:

$$\langle \mathbf{u}, \mathbf{v} \rangle = \mathbf{u} \cdot \mathbf{v} \quad \text{(hasil kali titik)}$$

Seperti sudah dibahas sebelumnya bahwa 4 sifat berikut dipenuhi:

1. $\langle \mathbf{u}, \mathbf{v} \rangle = \langle \mathbf{v}, \mathbf{u} \rangle$
2. $\langle (\mathbf{u} + \mathbf{v}), \mathbf{w} \rangle = \langle \mathbf{u}, \mathbf{w} \rangle + \langle \mathbf{v}, \mathbf{w} \rangle$

Sifat 3, dan 4 buktikan sebagai latihan.

## Hint

Rewrite every angle bracket as a dot product and use the coordinate sum. For property 4, the key fact is that a sum of squares is zero only when each square is zero.

## Solution

The two remaining axioms are:

3. $\langle k\mathbf{u}, \mathbf{v} \rangle = k\langle \mathbf{u}, \mathbf{v} \rangle$
4. $\langle \mathbf{v}, \mathbf{v} \rangle \ge 0$ dengan $\langle \mathbf{v}, \mathbf{v} \rangle = 0$ jika dan hanya jika $\mathbf{v} = \mathbf{0}$

3. Let $\mathbf{u} = (u_1, u_2, u_3)$ and $\mathbf{v} = (v_1, v_2, v_3)$ in $R^3$ and $k \in R$. Then $k\mathbf{u} = (ku_1, ku_2, ku_3)$ and

$$\langle k\mathbf{u}, \mathbf{v} \rangle = (k\mathbf{u}) \cdot \mathbf{v} = (ku_1)v_1 + (ku_2)v_2 + (ku_3)v_3 = k(u_1v_1 + u_2v_2 + u_3v_3) = k\langle \mathbf{u}, \mathbf{v} \rangle.$$

4. For $\mathbf{v} = (v_1, v_2, v_3)$,

$$\langle \mathbf{v}, \mathbf{v} \rangle = \mathbf{v} \cdot \mathbf{v} = v_1^2 + v_2^2 + v_3^2 \ge 0,$$

because each square is nonnegative. If $\mathbf{v} = \mathbf{0}$, the sum is $0$. Conversely, if $v_1^2 + v_2^2 + v_3^2 = 0$, then each square is $0$, so $v_1 = v_2 = v_3 = 0$ and $\mathbf{v} = \mathbf{0}$.

Properties 1 and 2 were proved on the slide by expanding both sides in coordinates. Together with 3 and 4 they show that $\langle \mathbf{u}, \mathbf{v} \rangle = \mathbf{u} \cdot \mathbf{v}$ is an inner product on $R^3$ (and, by the same argument, on $R^n$).
