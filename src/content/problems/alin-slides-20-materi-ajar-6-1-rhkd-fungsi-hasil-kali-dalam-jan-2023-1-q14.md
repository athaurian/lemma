---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 14
question_label: "Bukan hasil kali dalam di P3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 41)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Fungsi Hasil Kali Dalam deck. The slide's hint is used in the Hint section, and the solution appears on page 45."
  - "Academic year and term are not printed on the slides."
---

## Problem

Bukan hasil kali dalam di $P^{3}$

Dua sembarang vektor di $P^{3}$:
$$p = a_0 + a_1x + a_2x^2 + a_3x^3$$
$$q = b_0 + b_1x + b_2x^2 + b_3x^3$$

Didefinisikan: $\langle p, q \rangle = 2a_0b_0 + 2a_1b_1 - 7a_2b_2 + 3a_3b_3$

Apakah fungsi $\langle p, q \rangle$ merupakan hasil kali dalam di $P^{3}$?

## Hint

Take $p = 1 + x + x^2 + x^3$ and evaluate $\langle p, p \rangle$. Axiom 4 requires $\langle p, p \rangle = 0$ only when $p = 0$.

## Solution

For $p = 1 + x + x^2 + x^3$ the coefficients are $a_0 = a_1 = a_2 = a_3 = 1$, so
$$\langle p, p \rangle = 2\cdot1\cdot1 + 2\cdot1\cdot1 - 7\cdot1\cdot1 + 3\cdot1\cdot1 = 2 + 2 - 7 + 3 = 0.$$
But $p$ is not the zero polynomial. The positivity axiom fails, so $\langle p, q \rangle$ is not an inner product on $P^{3}$.

The failure comes from the negative coefficient $-7$: a weighted coefficient inner product is an inner product exactly when every weight is positive.
