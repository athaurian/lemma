---
id: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 4.3 Hasil Kali Silang, Persamaan Parametrik"
paper_slug: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik"
question_number: 8
question_label: "Post-test"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_3 Hasil Kali Silang, Persamaan Parametrik.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan: $R^4 = R \times R \times R \times R$

$k, m$ bilangan-bilangan nyata; $\mathbf{a}$, $\mathbf{b}$, dan $\mathbf{c}$ elemen-elemen di $R^4$

Selidiki apakah berlaku sifat berikut ini:

1. $\mathbf{a} + \mathbf{b} = \mathbf{b} + \mathbf{a}$
2. $\mathbf{a} + (\mathbf{b} + \mathbf{c}) = (\mathbf{a} + \mathbf{b}) + \mathbf{c}$
3. $\mathbf{a} + \mathbf{0} = \mathbf{0} + \mathbf{a} = \mathbf{a}$
4. $\mathbf{a} + (-\mathbf{a}) = \mathbf{0}$
5. $k(m\mathbf{a}) = (km)\mathbf{a}$
6. $k(\mathbf{a} + \mathbf{b}) = k\mathbf{a} + k\mathbf{b}$
7. $(k + m)\mathbf{a} = k\mathbf{a} + m\mathbf{a}$

Definisikan dot product di $R^4$.

## Hint

An element of $R^4$ is a quadruple $(a_1, a_2, a_3, a_4)$ of real numbers, operated on coordinatewise, so each identity reduces to one over the real numbers. The dot product extends the $R^3$ formula to four coordinates.

## Solution

Let $\mathbf{a} = (a_1, a_2, a_3, a_4)$, $\mathbf{b} = (b_1, b_2, b_3, b_4)$, and $\mathbf{c} = (c_1, c_2, c_3, c_4)$, with all components real, and use $\mathbf{a} + \mathbf{b} = (a_1 + b_1, \ldots, a_4 + b_4)$, $k\mathbf{a} = (ka_1, \ldots, ka_4)$, $\mathbf{0} = (0, 0, 0, 0)$, and $-\mathbf{a} = (-a_1, \ldots, -a_4)$.

All seven properties hold, for the same reasons as in $R^3$, checked coordinate by coordinate.

1. $\mathbf{a} + \mathbf{b} = (a_1 + b_1, \ldots, a_4 + b_4) = (b_1 + a_1, \ldots, b_4 + a_4) = \mathbf{b} + \mathbf{a}$, since real addition is commutative.
2. $\mathbf{a} + (\mathbf{b} + \mathbf{c}) = (a_1 + (b_1 + c_1), \ldots) = ((a_1 + b_1) + c_1, \ldots) = (\mathbf{a} + \mathbf{b}) + \mathbf{c}$, since real addition is associative.
3. $\mathbf{a} + \mathbf{0} = (a_1 + 0, \ldots, a_4 + 0) = \mathbf{a} = \mathbf{0} + \mathbf{a}$.
4. $\mathbf{a} + (-\mathbf{a}) = (a_1 - a_1, \ldots, a_4 - a_4) = (0, 0, 0, 0) = \mathbf{0}$.
5. $k(m\mathbf{a}) = (k(ma_1), \ldots, k(ma_4)) = ((km)a_1, \ldots, (km)a_4) = (km)\mathbf{a}$, since real multiplication is associative.
6. $k(\mathbf{a} + \mathbf{b}) = (k(a_1 + b_1), \ldots) = (ka_1 + kb_1, \ldots) = k\mathbf{a} + k\mathbf{b}$, by distributivity.
7. $(k + m)\mathbf{a} = ((k + m)a_1, \ldots) = (ka_1 + ma_1, \ldots) = k\mathbf{a} + m\mathbf{a}$, again by distributivity.

Each sum and scalar multiple is again a quadruple of real numbers, so $R^4$ is closed under both operations, and the seven properties make $R^4$ a vector space over $R$.

The dot product is defined by

$$\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3 + a_4b_4.$$

It is symmetric, since $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$, and positive definite, since $\mathbf{a} \cdot \mathbf{a} = a_1^2 + a_2^2 + a_3^2 + a_4^2 \ge 0$ with equality only when $a_1 = a_2 = a_3 = a_4 = 0$, that is, when $\mathbf{a} = \mathbf{0}$. It is also bilinear, for example $(\mathbf{a} + k\mathbf{b}) \cdot \mathbf{c} = \mathbf{a} \cdot \mathbf{c} + k(\mathbf{b} \cdot \mathbf{c})$.
