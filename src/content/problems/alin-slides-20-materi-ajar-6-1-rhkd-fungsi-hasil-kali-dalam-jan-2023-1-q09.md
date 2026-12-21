---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 9
question_label: "Buktikan: sifat positif"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide proof exercise from the Fungsi Hasil Kali Dalam deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Sifat hasil kali titik di $\mathbb{R}^{n}$ (4)

a. Hitunglah $\mathbf{a}\cdot\mathbf{a}$ nyatakan dalam hasil kali titik
b. Kapan $\mathbf{a}\cdot\mathbf{a} = 0$?

## Hint

Write $\mathbf{a}\cdot\mathbf{a}$ as a sum of squares, and remember that a sum of squares of real numbers vanishes only when every term is zero.

## Solution

a. For $\mathbf{a} = (a_1, \dots, a_n)$,
$$\mathbf{a}\cdot\mathbf{a} = a_1^2 + a_2^2 + \dots + a_n^2 = \lVert \mathbf{a} \rVert^2.$$
In terms of the dot product, $\mathbf{a}\cdot\mathbf{a}$ is the square of the length of $\mathbf{a}$, that is, $\lVert \mathbf{a} \rVert = \sqrt{\mathbf{a}\cdot\mathbf{a}}$.

b. $\mathbf{a}\cdot\mathbf{a} = 0$ exactly when $\mathbf{a} = \mathbf{0}$. Each term $a_i^2$ is nonnegative, so the sum is nonnegative and equals zero only if every $a_i^2 = 0$, that is, every $a_i = 0$. This is the positivity property: $\mathbf{a}\cdot\mathbf{a} \ge 0$, with equality if and only if $\mathbf{a} = \mathbf{0}$.
