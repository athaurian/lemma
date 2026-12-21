---
id: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Silang, Persamaan Garis dan Bidang (Materi Ajar 4_3, Januari 2023)"
paper_slug: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1"
question_number: 8
question_label: "Post-test (R4)"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/15_Materi Ajar 4_3 hasilKaliSilang, persm grs bid Januari 2023 (1).pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Post-test slide exercise with seven items plus a dot product definition, kept as parts of a single entry. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
  - "The items repeat the vector space axioms in R4, so the answer is a proof and the verification tier is self-derived."
---

## Problem

Diberikan: $\mathbb{R}^4 = \mathbb{R} \times \mathbb{R} \times \mathbb{R} \times \mathbb{R}$

$k, m$ bilangan-bilangan nyata, $\mathbf{a}$, $\mathbf{b}$, dan $\mathbf{c}$ elemen-elemen di $\mathbb{R}^4$

Selidiki apakah berlaku sifat berikut ini:
1. $\mathbf{a} + \mathbf{b} = \mathbf{b} + \mathbf{a}$
2. $\mathbf{a} + (\mathbf{b} + \mathbf{c}) = (\mathbf{a} + \mathbf{b}) + \mathbf{c}$
3. $\mathbf{a} + \mathbf{0} = \mathbf{0} + \mathbf{a} = \mathbf{a}$
4. $\mathbf{a} + (-\mathbf{a}) = \mathbf{0}$
5. $k(m\mathbf{a}) = (km)\mathbf{a}$
6. $k(\mathbf{a} + \mathbf{b}) = k\mathbf{a} + k\mathbf{b}$
7. $(k + m)\mathbf{a} = k\mathbf{a} + m\mathbf{a}$

Definisikan dot product di $\mathbb{R}^4$.

## Hint

An element of $\mathbb{R}^4$ is a quadruple $(a_1, a_2, a_3, a_4)$, and the operations are componentwise, exactly as in $\mathbb{R}^3$. For the dot product, sum the products of the corresponding components.

## Solution

Write $\mathbf{a} = (a_1, a_2, a_3, a_4)$, $\mathbf{b} = (b_1, b_2, b_3, b_4)$, $\mathbf{c} = (c_1, c_2, c_3, c_4)$, and $\mathbf{0} = (0, 0, 0, 0)$. Addition and scalar multiplication are componentwise:
$$\mathbf{a} + \mathbf{b} = (a_1 + b_1,\ a_2 + b_2,\ a_3 + b_3,\ a_4 + b_4), \qquad k\mathbf{a} = (ka_1,\ ka_2,\ ka_3,\ ka_4).$$

All seven properties are satisfied, with the same arguments as in $\mathbb{R}^3$, applied to four coordinates:

1. $\mathbf{a} + \mathbf{b} = (a_1 + b_1, \ldots, a_4 + b_4) = (b_1 + a_1, \ldots, b_4 + a_4) = \mathbf{b} + \mathbf{a}$, since real addition is commutative.

2. $\mathbf{a} + (\mathbf{b} + \mathbf{c}) = (a_1 + (b_1 + c_1), \ldots) = ((a_1 + b_1) + c_1, \ldots) = (\mathbf{a} + \mathbf{b}) + \mathbf{c}$, since real addition is associative.

3. Zero vector.
$$\mathbf{a} + \mathbf{0} = (a_1 + 0, \ldots, a_4 + 0) = (a_1, \ldots, a_4) = \mathbf{a},$$
and $\mathbf{0} + \mathbf{a} = \mathbf{a}$ by the same computation. Hence $\mathbf{a} + \mathbf{0} = \mathbf{0} + \mathbf{a} = \mathbf{a}$.

4. $\mathbf{a} + (-\mathbf{a}) = (a_1 - a_1, \ldots, a_4 - a_4) = (0, 0, 0, 0) = \mathbf{0}$.

5. $k(m\mathbf{a}) = (k(ma_1), \ldots, k(ma_4)) = ((km)a_1, \ldots, (km)a_4) = (km)\mathbf{a}$.

6. $k(\mathbf{a} + \mathbf{b}) = (k(a_1 + b_1), \ldots, k(a_4 + b_4)) = (ka_1 + kb_1, \ldots, ka_4 + kb_4) = k\mathbf{a} + k\mathbf{b}$.

7. $(k + m)\mathbf{a} = ((k + m)a_1, \ldots, (k + m)a_4) = (ka_1 + ma_1, \ldots, ka_4 + ma_4) = k\mathbf{a} + m\mathbf{a}$.

So $\mathbb{R}^4$ with componentwise operations is a vector space.

Define the dot product on $\mathbb{R}^4$ by
$$\mathbf{u}\cdot\mathbf{v} = u_1v_1 + u_2v_2 + u_3v_3 + u_4v_4.$$
It is symmetric and linear in each argument, and it is positive definite:
$$\mathbf{u}\cdot\mathbf{u} = u_1^2 + u_2^2 + u_3^2 + u_4^2 \ge 0,$$
with equality only when $\mathbf{u} = \mathbf{0}$.
