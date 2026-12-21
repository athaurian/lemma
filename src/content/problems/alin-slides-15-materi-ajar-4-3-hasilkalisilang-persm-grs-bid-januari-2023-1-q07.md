---
id: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Silang, Persamaan Garis dan Bidang (Materi Ajar 4_3, Januari 2023)"
paper_slug: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1"
question_number: 7
question_label: "Post-test (R3)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/15_Materi Ajar 4_3 hasilKaliSilang, persm grs bid Januari 2023 (1).pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Post-test slide exercise with seven items sharing one setup, kept as parts of a single entry. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
  - "The items are the vector space axioms for R3 with componentwise operations, so the answer is a proof and the verification tier is self-derived."
---

## Problem

Diberikan:
$k, m$ bilangan-bilangan nyata, $\mathbf{a}$, $\mathbf{b}$, dan $\mathbf{c}$ vektor di $\mathbb{R}^3$

Tunjukkan bahwa:
1. $\mathbf{a} + \mathbf{b} = \mathbf{b} + \mathbf{a}$
2. $\mathbf{a} + (\mathbf{b} + \mathbf{c}) = (\mathbf{a} + \mathbf{b}) + \mathbf{c}$
3. $\mathbf{a} + \mathbf{0} = \mathbf{0} + \mathbf{a} = \mathbf{a}$
4. $\mathbf{a} + (-\mathbf{a}) = \mathbf{0}$
5. $k(m\mathbf{a}) = (km)\mathbf{a}$
6. $k(\mathbf{a} + \mathbf{b}) = k\mathbf{a} + k\mathbf{b}$
7. $(k + m)\mathbf{a} = k\mathbf{a} + m\mathbf{a}$

## Hint

Write $\mathbf{a} = (a_1, a_2, a_3)$ and similarly for $\mathbf{b}$ and $\mathbf{c}$, then compare the two sides of each identity component by component. Every identity reduces to a familiar law of the real numbers.

## Solution

Write $\mathbf{a} = (a_1, a_2, a_3)$, $\mathbf{b} = (b_1, b_2, b_3)$, $\mathbf{c} = (c_1, c_2, c_3)$, and $\mathbf{0} = (0, 0, 0)$. Addition and scalar multiplication in $\mathbb{R}^3$ are componentwise:
$$\mathbf{a} + \mathbf{b} = (a_1 + b_1,\ a_2 + b_2,\ a_3 + b_3), \qquad k\mathbf{a} = (ka_1,\ ka_2,\ ka_3).$$

1. $\mathbf{a} + \mathbf{b} = (a_1 + b_1,\ a_2 + b_2,\ a_3 + b_3) = (b_1 + a_1,\ b_2 + a_2,\ b_3 + a_3) = \mathbf{b} + \mathbf{a}$, since addition of real numbers is commutative.

2. Associativity.
$$\mathbf{a} + (\mathbf{b} + \mathbf{c}) = (a_1 + (b_1 + c_1),\ a_2 + (b_2 + c_2),\ a_3 + (b_3 + c_3)) = ((a_1 + b_1) + c_1,\ (a_2 + b_2) + c_2,\ (a_3 + b_3) + c_3) = (\mathbf{a} + \mathbf{b}) + \mathbf{c}.$$
This uses the associativity of addition of real numbers.

3. Zero vector.
$$\mathbf{a} + \mathbf{0} = (a_1 + 0,\ a_2 + 0,\ a_3 + 0) = (a_1, a_2, a_3) = \mathbf{a},$$
and $\mathbf{0} + \mathbf{a} = \mathbf{a}$ by the same computation. Hence $\mathbf{a} + \mathbf{0} = \mathbf{0} + \mathbf{a} = \mathbf{a}$.

4. $\mathbf{a} + (-\mathbf{a}) = (a_1 - a_1,\ a_2 - a_2,\ a_3 - a_3) = (0, 0, 0) = \mathbf{0}$.

5. $k(m\mathbf{a}) = k(ma_1,\ ma_2,\ ma_3) = (k(ma_1),\ k(ma_2),\ k(ma_3)) = ((km)a_1,\ (km)a_2,\ (km)a_3) = (km)\mathbf{a}$.

6. $k(\mathbf{a} + \mathbf{b}) = (k(a_1 + b_1),\ k(a_2 + b_2),\ k(a_3 + b_3)) = (ka_1 + kb_1,\ ka_2 + kb_2,\ ka_3 + kb_3) = k\mathbf{a} + k\mathbf{b}$.

7. $(k + m)\mathbf{a} = ((k + m)a_1,\ (k + m)a_2,\ (k + m)a_3) = (ka_1 + ma_1,\ ka_2 + ma_2,\ ka_3 + ma_3) = k\mathbf{a} + m\mathbf{a}$.

All seven properties are satisfied, so $\mathbb{R}^3$ with componentwise addition and scalar multiplication satisfies the vector space axioms.
