---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 11
question_label: "Hasil kali dalam berbobot"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 34)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 36)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $\mathbf{u}$ dan $\mathbf{v}$ dua vektor di $R^3$, didefinisikan:

$$\langle \mathbf{u}, \mathbf{v} \rangle = 3u_1v_1 + 2u_2v_2 + 5u_3v_3.$$

Diselidiki apakah 4 aksioma berikut dipenuhi.

1. $\langle \mathbf{u}, \mathbf{v} \rangle = \langle \mathbf{v}, \mathbf{u} \rangle$
2. $\langle (\mathbf{u} + \mathbf{v}), \mathbf{w} \rangle = \langle \mathbf{u}, \mathbf{w} \rangle + \langle \mathbf{v}, \mathbf{w} \rangle$
3. $\langle k\mathbf{u}, \mathbf{v} \rangle = k\langle \mathbf{u}, \mathbf{v} \rangle$
4. $\langle \mathbf{v}, \mathbf{v} \rangle \ge 0$ dengan $\langle \mathbf{v}, \mathbf{v} \rangle = 0$ jika dan hanya jika $\mathbf{v} = \mathbf{0}$

## Hint

Each axiom is a statement about a sum of three terms. Compare the two sides term by term, and for axiom 4 use that every coefficient is positive.

## Solution

Write the vectors in coordinates as $\mathbf{u} = (u_1, u_2, u_3)$, $\mathbf{v} = (v_1, v_2, v_3)$ and $\mathbf{w} = (w_1, w_2, w_3)$. Let $k$ be any real scalar.

1. $\langle \mathbf{u}, \mathbf{v} \rangle = 3u_1v_1 + 2u_2v_2 + 5u_3v_3 = 3v_1u_1 + 2v_2u_2 + 5v_3u_3 = \langle \mathbf{v}, \mathbf{u} \rangle$, by commutativity of real multiplication.

2. Since $\mathbf{u} + \mathbf{v} = (u_1 + v_1, u_2 + v_2, u_3 + v_3)$.

$$\begin{aligned} \langle \mathbf{u} + \mathbf{v}, \mathbf{w} \rangle &= 3(u_1 + v_1)w_1 + 2(u_2 + v_2)w_2 + 5(u_3 + v_3)w_3 \\ &= (3u_1w_1 + 2u_2w_2 + 5u_3w_3) + (3v_1w_1 + 2v_2w_2 + 5v_3w_3) \\ &= \langle \mathbf{u}, \mathbf{w} \rangle + \langle \mathbf{v}, \mathbf{w} \rangle. \end{aligned}$$

3. $\langle k\mathbf{u}, \mathbf{v} \rangle = 3(ku_1)v_1 + 2(ku_2)v_2 + 5(ku_3)v_3 = k(3u_1v_1 + 2u_2v_2 + 5u_3v_3) = k\langle \mathbf{u}, \mathbf{v} \rangle$.

4. $\langle \mathbf{v}, \mathbf{v} \rangle = 3v_1^2 + 2v_2^2 + 5v_3^2 \ge 0$, since every term is a nonnegative coefficient times a square. If $\mathbf{v} = \mathbf{0}$ the value is $0$. If $3v_1^2 + 2v_2^2 + 5v_3^2 = 0$, each term is $0$, and because the coefficients are nonzero, $v_1 = v_2 = v_3 = 0$, so $\mathbf{v} = \mathbf{0}$.

All four axioms hold, so this weighted product is an inner product on $R^3$.
