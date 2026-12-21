---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 3
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 12-15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Ruang Vektor Umum deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 2: Ruang vektor $R^2$.

$R^2$ merupakan himpunan semua vektor pada bidang $R^2$.

$$R^2 = \{\mathbf{u} : \mathbf{u} = (u_1, u_2),\ u_1, u_2 \in R\}$$

Operasi penjumlahan ($+$) didefinisikan sebagai berikut.

$$\mathbf{u} = (u_1, u_2), \quad \mathbf{v} = (v_1, v_2), \quad \mathbf{u} + \mathbf{v} = (u_1 + v_1, u_2 + v_2)$$

Operasi perkalian dengan skalar ($\cdot$) didefinisikan sebagai berikut.

$$k\mathbf{u} = k(u_1, u_2) = (ku_1, ku_2)$$

Elemen nol di $R^2$: $\mathbf{0} = (0,0)$.

Untuk membuktikan $R^2$ ruang vektor, kesepuluh aksioma harus dipenuhi.

## Hint

Check each axiom with the componentwise definitions, using that sums and products of real numbers satisfy the same law in each coordinate.

## Solution

Write $\mathbf{u} = (u_1, u_2)$, $\mathbf{v} = (v_1, v_2)$, $\mathbf{w} = (w_1, w_2)$ and $\mathbf{0} = (0, 0)$. The slide verifies the axioms in the following order.

1. Axiom 1 (closure under addition): $\mathbf{u} + \mathbf{v} = (u_1 + v_1,\ u_2 + v_2)$, a pair of real numbers, so it lies in $R^2$.
2. Axiom 6 (closure under scalar multiplication): $k\mathbf{u} = (ku_1, ku_2)$, again a pair of real numbers, so it lies in $R^2$.
3. Axiom 4 (zero element): $\mathbf{u} + \mathbf{0} = (u_1 + 0,\ u_2 + 0) = (u_1, u_2) = \mathbf{u}$.
4. Axiom 10 (scalar identity): $1\mathbf{u} = (1u_1, 1u_2) = (u_1, u_2) = \mathbf{u}$.
5. Axiom 5 (additive inverse): $-\mathbf{u} = -1(u_1, u_2) = (-u_1, -u_2)$ and $\mathbf{u} + (-\mathbf{u}) = (u_1 - u_1,\ u_2 - u_2) = (0, 0) = \mathbf{0}$.
6. Axiom 2 (commutativity): $\mathbf{u} + \mathbf{v} = (u_1 + v_1,\ u_2 + v_2) = (v_1 + u_1,\ v_2 + u_2) = \mathbf{v} + \mathbf{u}$, since addition of real numbers is commutative.
7. Axiom 3 (associativity): $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = (u_1 + v_1 + w_1,\ u_2 + v_2 + w_2) = \mathbf{u} + (\mathbf{v} + \mathbf{w})$.
8. Axiom 7 (distributivity of scalar multiplication over vector addition): $k(\mathbf{u} + \mathbf{v}) = (k(u_1 + v_1),\ k(u_2 + v_2)) = (ku_1 + kv_1,\ ku_2 + kv_2) = k\mathbf{u} + k\mathbf{v}$.
9. Axiom 8 (distributivity of scalar addition over a vector): $(k + l)\mathbf{u} = ((k + l)u_1,\ (k + l)u_2) = (ku_1 + lu_1,\ ku_2 + lu_2) = k\mathbf{u} + l\mathbf{u}$.
10. Axiom 9 (associativity of scalar multiplication): $k(l\mathbf{u}) = (klu_1,\ klu_2) = (kl)\mathbf{u}$.

All ten axioms are satisfied, so $(R^2, +, \cdot)$ is a vector space over $R$.
