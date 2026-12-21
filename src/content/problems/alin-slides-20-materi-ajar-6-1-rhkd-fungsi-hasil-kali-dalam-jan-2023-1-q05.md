---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 5
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Fungsi Hasil Kali Dalam deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 1

1. Definisikan hasil kali titik di $\mathbb{R}^{2}$ dengan rumus hasil kali titik yang lain (dengan melibatkan cosinus sudut antara $\mathbf{a}$ dan $\mathbf{b}$)
2. Definisikan hasil kali titik di $\mathbb{R}^{3}$
3. Definisikan hasi kali titik di $\mathbb{R}^{n}$
4. B/S hasil kali titik di $\mathbb{R}^{n}$ adalah fungsi dari $\mathbb{R}^{n}$ ke $\mathbb{R}$

## Hint

For the first three items use both the component formula and the geometric formula with the cosine. For the last item, count how many vector arguments the dot product takes.

## Solution

1. In $\mathbb{R}^2$, besides $\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2$, one can define $\mathbf{a}\cdot\mathbf{b} = \lVert \mathbf{a} \rVert\,\lVert \mathbf{b} \rVert \cos\theta$, where $\theta$ is the angle between $\mathbf{a}$ and $\mathbf{b}$.
2. In $\mathbb{R}^3$, $\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3 = \lVert \mathbf{a} \rVert\,\lVert \mathbf{b} \rVert \cos\theta$.
3. In $\mathbb{R}^n$, $\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2 + \dots + a_nb_n$.
4. Salah. The dot product takes two vectors, so it is a function from $\mathbb{R}^n \times \mathbb{R}^n$ to $\mathbb{R}$, not from $\mathbb{R}^n$ to $\mathbb{R}$. Writing it as $\mathbb{R}^n \to \mathbb{R}$ is the common mistake noted on the previous slide.
