---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 4
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 16-19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Ruang Vektor Umum deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 3: Ruang vektor $R^n$.

$R^n$ merupakan himpunan semua vektor pada ruang $R^n$.

$$R^n = \{\mathbf{u} : \mathbf{u} = (u_1, u_2, u_3, \dots, u_n),\ u_1, u_2, u_3, \dots, u_n \in R\}$$

Operasi penjumlahan ($+$) didefinisikan sebagai berikut.

$$\mathbf{u} = (u_1, u_2, \dots, u_n), \quad \mathbf{v} = (v_1, v_2, \dots, v_n)$$

$$\mathbf{u} + \mathbf{v} = (u_1 + v_1, u_2 + v_2, \dots, u_n + v_n)$$

Operasi perkalian dengan skalar ($\cdot$) didefinisikan sebagai berikut.

$$k\mathbf{u} = k(u_1, u_2, \dots, u_n) = (ku_1, ku_2, \dots, ku_n)$$

Elemen nol di $R^n$: $\mathbf{0} = (0, 0, \dots, 0)$.

Untuk membuktikan $R^n$ ruang vektor, kesepuluh aksioma harus dipenuhi.

## Hint

Each axiom is satisfied coordinate by coordinate, exactly as in $R^2$, because the operations act on each coordinate separately.

## Solution

Write $\mathbf{u} = (u_1, \dots, u_n)$, $\mathbf{v} = (v_1, \dots, v_n)$, $\mathbf{w} = (w_1, \dots, w_n)$ and $\mathbf{0} = (0, \dots, 0)$. The slide verifies the axioms in the following order.

1. Axiom 1 (closure under addition): $\mathbf{u} + \mathbf{v} = (u_1 + v_1, \dots, u_n + v_n)$ is an $n$-tuple of real numbers, hence in $R^n$.
2. Axiom 6 (closure under scalar multiplication): $k\mathbf{u} = (ku_1, \dots, ku_n)$ is an $n$-tuple of real numbers, hence in $R^n$.
3. Axiom 4 (zero element): $\mathbf{u} + \mathbf{0} = (u_1 + 0, \dots, u_n + 0) = (u_1, \dots, u_n) = \mathbf{u}$.
4. Axiom 10 (scalar identity): $1\mathbf{u} = (1u_1, \dots, 1u_n) = (u_1, \dots, u_n) = \mathbf{u}$.
5. Axiom 5 (additive inverse): $-\mathbf{u} = (-u_1, \dots, -u_n)$ and $\mathbf{u} + (-\mathbf{u}) = (u_1 - u_1, \dots, u_n - u_n) = (0, \dots, 0) = \mathbf{0}$.
6. Axiom 2 (commutativity): $u_i + v_i = v_i + u_i$ in every coordinate, therefore $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$.
7. Axiom 3 (associativity): $(\mathbf{u} + \mathbf{v}) + \mathbf{w}$ and $\mathbf{u} + (\mathbf{v} + \mathbf{w})$ both have $u_i + v_i + w_i$ in coordinate $i$.
8. Axiom 7 (distributivity of scalar multiplication over vector addition): $k(\mathbf{u} + \mathbf{v}) = (k(u_1 + v_1), \dots, k(u_n + v_n)) = (ku_1 + kv_1, \dots, ku_n + kv_n) = k\mathbf{u} + k\mathbf{v}$.
9. Axiom 8 (distributivity of scalar addition over a vector): $(k + l)\mathbf{u} = ((k + l)u_1, \dots, (k + l)u_n) = (ku_1 + lu_1, \dots, ku_n + lu_n) = k\mathbf{u} + l\mathbf{u}$.
10. Axiom 9 (associativity of scalar multiplication): $k(l\mathbf{u}) = (klu_1, \dots, klu_n) = (kl)\mathbf{u}$.

All ten axioms are satisfied, therefore $(R^n, +, \cdot)$ is a vector space over $R$.
