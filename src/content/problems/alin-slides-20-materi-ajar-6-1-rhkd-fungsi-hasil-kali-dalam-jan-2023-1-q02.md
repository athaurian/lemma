---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 2
question_label: "Hasil kali titik di Rn"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide activity from the Fungsi Hasil Kali Dalam deck. The Catatan block on the slide gives brief answers, which are reproduced in the solution."
  - "Academic year and term are not printed on the slides."
---

## Problem

Hasil kali titik di $\mathbb{R}^n$

1. Tuliskan rumus untuk menentukan $\mathbf{a}\cdot\mathbf{b}$
2. Apakah $\mathbf{a}\cdot\mathbf{b} = \mathbf{b}\cdot\mathbf{a}$?
3. Benarkah jika soal nomer 2 dibuktikan dengan contoh?
4. Sebutkan sifat-sifat dari hasil kali titik

## Hint

Recall both the algebraic formula with components and the geometric formula with the cosine. Then think about what a single example can and cannot prove.

## Solution

1. There are two definitions. Algebraically, for $\mathbf{a} = (a_1, \dots, a_n)$ and $\mathbf{b} = (b_1, \dots, b_n)$,
   $$\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2 + \dots + a_nb_n.$$
   Geometrically, $\mathbf{a}\cdot\mathbf{b} = \lVert \mathbf{a} \rVert\,\lVert \mathbf{b} \rVert \cos\theta$, where $\theta$ is the angle between the vectors.
2. Yes, the dot product is symmetric, since $a_1b_1 + \dots + a_nb_n = b_1a_1 + \dots + b_na_n$.
3. No. A single example only illustrates the claim. To prove that $\mathbf{a}\cdot\mathbf{b} = \mathbf{b}\cdot\mathbf{a}$ for all vectors, the identity must be shown for arbitrary $\mathbf{a}$ and $\mathbf{b}$ in $\mathbb{R}^n$ by expanding both sides into components.
4. The four basic properties are symmetry $\mathbf{a}\cdot\mathbf{b} = \mathbf{b}\cdot\mathbf{a}$, homogeneity $(k\mathbf{a})\cdot\mathbf{b} = k(\mathbf{a}\cdot\mathbf{b})$, additivity $\mathbf{a}\cdot(\mathbf{b}+\mathbf{c}) = \mathbf{a}\cdot\mathbf{b} + \mathbf{a}\cdot\mathbf{c}$, and positivity $\mathbf{a}\cdot\mathbf{a} \ge 0$ with $\mathbf{a}\cdot\mathbf{a} = 0$ if and only if $\mathbf{a} = \mathbf{0}$.
