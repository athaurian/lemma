---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 15
question_label: "Refleksi"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 48)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide reflection exercise from the Fungsi Hasil Kali Dalam deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Refleksi

Di $\mathbb{R}^{2}$ ada berapa banyak fungsi hasil kali dalam yang kita bias definisikan?

Tuliskan ruang hasil kali dalam $\mathbb{R}^{2}$ selain ruang Euclid.

Tuliskan suatu ruang hasil kali dalam dengan ruang vektor $P^{3}$. Definiskan fungsi hasil kali dalamnya.

Buatlah suatu ruang hasil kali dalam dari $M_{2\times3}$.

Untuk membentuk ruang hasil kali dalam harus ada 2 komponen: ruang vektor, dan fungsi hasil kali dalam.

## Hint

Any positive weights give an inner product on $\mathbb{R}^n$, any positive definite matrix does too, and on spaces of polynomials or matrices an integral or a trace gives one more.

## Solution

- There are infinitely many inner product functions on $\mathbb{R}^2$. For every pair of positive weights $w_1, w_2$, $\langle u, v \rangle = w_1u_1v_1 + w_2u_2v_2$ is an inner product, and there are infinitely many such pairs. More generally, $\langle u, v \rangle = u^T M v$ for any symmetric positive definite matrix $M$ is an inner product.
- An inner product space on $\mathbb{R}^2$ other than the Euclidean one: $\langle u, v \rangle = 2u_1v_1 + 3u_2v_2$. It satisfies all four axioms because both weights are positive.
- On $P^{3}$: define $\langle p, q \rangle = \int_{-1}^{1} p(x)q(x)\,dx$. Symmetry, additivity, and homogeneity are immediate from linearity of the integral, and positivity holds because $\langle p, p \rangle = \int_{-1}^{1} p(x)^2\,dx \ge 0$ with equality only when $p = 0$. The deck itself shows this function is an inner product on $P^{3}$.
- On $M_{2\times3}$: define $\langle A, B \rangle = \operatorname{trace}(A^T B) = \sum_{i=1}^{2}\sum_{j=1}^{3} a_{ij}b_{ij}$. It is symmetric and bilinear, and $\langle A, A \rangle = \sum_{i,j} a_{ij}^2 \ge 0$ with equality only when $A$ is the zero matrix. This is the Frobenius inner product.
