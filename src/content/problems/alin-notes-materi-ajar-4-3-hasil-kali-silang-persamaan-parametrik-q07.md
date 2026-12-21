---
id: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 4.3 Hasil Kali Silang, Persamaan Parametrik"
paper_slug: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik"
question_number: 7
question_label: "Post-test"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_3 Hasil Kali Silang, Persamaan Parametrik.pdf (p. 22)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan: $k, m$ bilangan-bilangan nyata; $\mathbf{a}$, $\mathbf{b}$, dan $\mathbf{c}$ vektor di $R^3$.

Tunjukkan bahwa:

1. $\mathbf{a} + \mathbf{b} = \mathbf{b} + \mathbf{a}$
2. $\mathbf{a} + (\mathbf{b} + \mathbf{c}) = (\mathbf{a} + \mathbf{b}) + \mathbf{c}$
3. $\mathbf{a} + \mathbf{0} = \mathbf{0} + \mathbf{a} = \mathbf{a}$
4. $\mathbf{a} + (-\mathbf{a}) = \mathbf{0}$
5. $k(m\mathbf{a}) = (km)\mathbf{a}$
6. $k(\mathbf{a} + \mathbf{b}) = k\mathbf{a} + k\mathbf{b}$
7. $(k + m)\mathbf{a} = k\mathbf{a} + m\mathbf{a}$

## Hint

Write each vector as a triple of real components, $\mathbf{a} = (a_1, a_2, a_3)$, and use the componentwise definitions of addition and scalar multiplication. Each identity then reduces to an identity between real numbers.

## Solution

Let $\mathbf{a} = (a_1, a_2, a_3)$, $\mathbf{b} = (b_1, b_2, b_3)$, and $\mathbf{c} = (c_1, c_2, c_3)$, with all components real. Recall that addition and scalar multiplication act coordinatewise, $\mathbf{a} + \mathbf{b} = (a_1 + b_1, a_2 + b_2, a_3 + b_3)$ and $k\mathbf{a} = (ka_1, ka_2, ka_3)$, with $\mathbf{0} = (0, 0, 0)$ and $-\mathbf{a} = (-a_1, -a_2, -a_3)$.

Each identity is checked one coordinate at a time.

1. $\mathbf{a} + \mathbf{b} = (a_1 + b_1, a_2 + b_2, a_3 + b_3) = (b_1 + a_1, b_2 + a_2, b_3 + a_3) = \mathbf{b} + \mathbf{a}$, since addition of real numbers is commutative.
2. $\mathbf{a} + (\mathbf{b} + \mathbf{c}) = (a_1 + (b_1 + c_1),\ a_2 + (b_2 + c_2),\ a_3 + (b_3 + c_3)) = ((a_1 + b_1) + c_1,\ (a_2 + b_2) + c_2,\ (a_3 + b_3) + c_3) = (\mathbf{a} + \mathbf{b}) + \mathbf{c}$, since addition of real numbers is associative.
3. $\mathbf{a} + \mathbf{0} = (a_1 + 0, a_2 + 0, a_3 + 0) = (a_1, a_2, a_3) = \mathbf{a}$, and $\mathbf{0} + \mathbf{a} = \mathbf{a}$ by the same computation.
4. $\mathbf{a} + (-\mathbf{a}) = (a_1 - a_1,\ a_2 - a_2,\ a_3 - a_3) = (0, 0, 0) = \mathbf{0}$.
5. $k(m\mathbf{a}) = k(ma_1, ma_2, ma_3) = (k(ma_1), k(ma_2), k(ma_3)) = ((km)a_1, (km)a_2, (km)a_3) = (km)\mathbf{a}$, since multiplication of real numbers is associative.
6. $k(\mathbf{a} + \mathbf{b}) = k(a_1 + b_1,\ a_2 + b_2,\ a_3 + b_3) = (k(a_1 + b_1),\ k(a_2 + b_2),\ k(a_3 + b_3)) = (ka_1 + kb_1,\ ka_2 + kb_2,\ ka_3 + kb_3) = k\mathbf{a} + k\mathbf{b}$, by distributivity over the real numbers.
7. $(k + m)\mathbf{a} = ((k + m)a_1,\ (k + m)a_2,\ (k + m)a_3) = (ka_1 + ma_1,\ ka_2 + ma_2,\ ka_3 + ma_3) = k\mathbf{a} + m\mathbf{a}$, again by distributivity.

In every case the right-hand side is again a triple of real numbers, so $R^3$ is closed under both operations. The seven identities are exactly the vector-space axioms, so $R^3$ with these operations is a vector space over $R$.
