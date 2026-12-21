---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 7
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 22)"
rubric_files: []
has_diagram: false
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

Each axiom is satisfied component by component, exactly as in $R^2$, because addition and scalar multiplication act on each coordinate separately.

## Solution

Write $\mathbf{u} = (u_1, \dots, u_n)$, $\mathbf{v} = (v_1, \dots, v_n)$, $\mathbf{w} = (w_1, \dots, w_n)$ and $\mathbf{0} = (0, \dots, 0)$.

1. Closed under addition: $\mathbf{u} + \mathbf{v} = (u_1 + v_1, \dots, u_n + v_n) \in R^n$.
2. Commutative: $\mathbf{u} + \mathbf{v} = (u_1 + v_1, \dots, u_n + v_n) = (v_1 + u_1, \dots, v_n + u_n) = \mathbf{v} + \mathbf{u}$.
3. Associative: $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = (u_1 + v_1 + w_1, \dots, u_n + v_n + w_n) = \mathbf{u} + (\mathbf{v} + \mathbf{w})$.
4. Zero element: $\mathbf{u} + \mathbf{0} = (u_1 + 0, \dots, u_n + 0) = \mathbf{u}$.
5. Additive inverse: with $-\mathbf{u} = (-u_1, \dots, -u_n)$, $\mathbf{u} + (-\mathbf{u}) = (u_1 - u_1, \dots, u_n - u_n) = \mathbf{0}$.
6. Closed under scalar multiplication: $k\mathbf{u} = (ku_1, \dots, ku_n) \in R^n$.
7. Distributive over vector addition: $k(\mathbf{u} + \mathbf{v}) = (k(u_1 + v_1), \dots, k(u_n + v_n)) = k\mathbf{u} + k\mathbf{v}$.
8. Distributive over scalar addition: $(k + l)\mathbf{u} = ((k + l)u_1, \dots, (k + l)u_n) = k\mathbf{u} + l\mathbf{u}$.
9. Associative scalar multiplication: $k(l\mathbf{u}) = (klu_1, \dots, klu_n) = (kl)\mathbf{u}$.
10. Scalar identity: $1\mathbf{u} = (1u_1, \dots, 1u_n) = \mathbf{u}$.

All ten axioms are satisfied, so $(R^n, +, \cdot)$ is a vector space.
