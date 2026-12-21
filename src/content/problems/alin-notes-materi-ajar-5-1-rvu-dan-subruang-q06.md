---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 6
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-1-rvu-dan-subruang-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 18)"
rubric_files: []
has_diagram: false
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

Check each of the ten axioms using the componentwise definitions, with $u_1, u_2, v_1, v_2$ real numbers.

## Solution

Write $\mathbf{u} = (u_1, u_2)$, $\mathbf{v} = (v_1, v_2)$, $\mathbf{w} = (w_1, w_2)$ and $\mathbf{0} = (0,0)$.

1. Closed under addition: $\mathbf{u} + \mathbf{v} = (u_1 + v_1, u_2 + v_2) \in R^2$.
2. Commutative: $\mathbf{u} + \mathbf{v} = (u_1 + v_1, u_2 + v_2) = (v_1 + u_1, v_2 + u_2) = \mathbf{v} + \mathbf{u}$.
3. Associative: $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = (u_1 + v_1 + w_1, u_2 + v_2 + w_2) = \mathbf{u} + (\mathbf{v} + \mathbf{w})$.
4. Zero element: $\mathbf{u} + \mathbf{0} = (u_1 + 0, u_2 + 0) = (u_1, u_2) = \mathbf{u}$.
5. Additive inverse: with $-\mathbf{u} = (-u_1, -u_2)$, $\mathbf{u} + (-\mathbf{u}) = (u_1 - u_1, u_2 - u_2) = (0,0) = \mathbf{0}$.
6. Closed under scalar multiplication: $k\mathbf{u} = (ku_1, ku_2) \in R^2$.
7. Distributive over vector addition: $k(\mathbf{u} + \mathbf{v}) = (k(u_1 + v_1), k(u_2 + v_2)) = (ku_1, ku_2) + (kv_1, kv_2) = k\mathbf{u} + k\mathbf{v}$.
8. Distributive over scalar addition: $(k + l)\mathbf{u} = ((k + l)u_1, (k + l)u_2) = (ku_1, ku_2) + (lu_1, lu_2) = k\mathbf{u} + l\mathbf{u}$.
9. Associative scalar multiplication: $k(l\mathbf{u}) = (klu_1, klu_2) = (kl)\mathbf{u}$.
10. Scalar identity: $1\mathbf{u} = (1u_1, 1u_2) = \mathbf{u}$.

All ten axioms are satisfied, so $(R^2, +, \cdot)$ is a vector space.
