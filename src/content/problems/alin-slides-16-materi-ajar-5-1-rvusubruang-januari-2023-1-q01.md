---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 1
question_label: "Pre-test"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 5-6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Pre-test slide of the Materi Ajar 5.1 Ruang Vektor Umum deck. No answer key is printed: the 'Jawaban pretest' slide repeats the statements with empty (benar / salah) placeholders."
  - "Academic year and term are not printed on the slides."
---

## Problem

Jawablah pertanyaan-pertanyaan berikut ini:

$V$ adalah himpunan semua vektor di ruang $R^3$.

$$V = \{\mathbf{v} = \vec{v} = (v_1, v_2, v_3) \mid v_1, v_2, v_3 \in R\}$$

Jika $\mathbf{a}$, $\mathbf{b}$ dan $\mathbf{c}$ adalah vektor-vektor di $V$, $k$ dan $l$ adalah skalar bilangan real. Tentukan pernyataan-pernyataan berikut ini adalah benar atau salah.

1. (benar / salah) Hasil penjumlahan $\mathbf{a} + \mathbf{b}$ merupakan vektor di $R^3$
2. (benar / salah) $\mathbf{a} + \mathbf{b} = \mathbf{b} + \mathbf{a}$
3. (benar / salah) $\mathbf{a} + (\mathbf{b} + \mathbf{c}) = (\mathbf{a} + \mathbf{b}) + \mathbf{c}$
4. (benar / salah) $\mathbf{a} + \mathbf{0} = \mathbf{a}$, dengan $\mathbf{0} = (0, 0, 0)$
5. (benar / salah) $\mathbf{a} + (-\mathbf{a}) = \mathbf{0}$, dengan $-\mathbf{a} = (-a_1, -a_2, -a_3)$
6. (benar / salah) Hasil perkalian $ku$ merupakan vektor di $R^3$
7. (benar / salah) $k(\mathbf{a} + \mathbf{b}) = k\mathbf{a} + k\mathbf{b}$
8. (benar / salah) $(k + l)\mathbf{a} = k\mathbf{a} + l\mathbf{a}$
9. (benar / salah) $k(l\mathbf{a}) = (kl)\mathbf{a}$
10. (benar / salah) $1\mathbf{a} = \mathbf{a}$

## Hint

Compare each statement with the ten vector-space axioms for $R^3$ under componentwise addition and scalar multiplication.

## Solution

All ten statements are TRUE (benar), because each one is a vector-space axiom satisfied by $R^3$ with componentwise operations. Write $\mathbf{a} = (a_1, a_2, a_3)$, $\mathbf{b} = (b_1, b_2, b_3)$, $\mathbf{c} = (c_1, c_2, c_3)$.

1. Closure under addition: $\mathbf{a} + \mathbf{b} = (a_1 + b_1, a_2 + b_2, a_3 + b_3) \in R^3$.
2. Commutativity: $a_i + b_i = b_i + a_i$ in each coordinate, so $\mathbf{a} + \mathbf{b} = \mathbf{b} + \mathbf{a}$.
3. Associativity: $a_i + (b_i + c_i) = (a_i + b_i) + c_i$ in each coordinate.
4. Zero element: $\mathbf{a} + (0, 0, 0) = (a_1, a_2, a_3) = \mathbf{a}$.
5. Additive inverse: $(a_1, a_2, a_3) + (-a_1, -a_2, -a_3) = (0, 0, 0)$.
6. Closure under scalar multiplication: for $\mathbf{u} \in R^3$, $k\mathbf{u} = (ku_1, ku_2, ku_3) \in R^3$ (the slide prints the vector as a plain $u$).
7. Distributivity of scalar multiplication over vector addition: $k(\mathbf{a} + \mathbf{b}) = (k(a_i + b_i)) = (ka_i + kb_i) = k\mathbf{a} + k\mathbf{b}$.
8. Distributivity of scalar addition over a vector: $(k + l)\mathbf{a} = ((k + l)a_i) = (ka_i + la_i) = k\mathbf{a} + l\mathbf{a}$.
9. Associativity of scalar multiplication: $k(l\mathbf{a}) = (k(la_i)) = ((kl)a_i) = (kl)\mathbf{a}$.
10. Scalar identity: $1\mathbf{a} = (1a_i) = (a_i) = \mathbf{a}$.

Since all ten are satisfied, $R^3$ is a vector space and every statement is benar. The slide adds that $\mathbf{i} = (1, 0, 0)$, $\mathbf{j} = (0, 1, 0)$ and $\mathbf{k} = (0, 0, 1)$ are sample vectors in $R^3$.
