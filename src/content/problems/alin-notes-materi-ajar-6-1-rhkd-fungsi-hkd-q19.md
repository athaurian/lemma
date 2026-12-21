---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 19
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 57)"
rubric_files: []
has_diagram: false
---

## Problem

- Di $R^2$ ada berapa banyak fungsi hasil kali dalam yang kita bias definisikan?
- Tuliskan ruang hasil kali dalam $R^2$ selain ruang Euclid.
- Tuliskan suatu ruang hasil kali dalam dengan ruang vektor $P^3$. Definiskan fungsi hasil kali dalamnya.
- Buatlah suatu ruang hasil kali dalam dari $M^{2 \times 3}$

## Hint

An inner product on $R^n$ can be built from any positive weights, which gives infinitely many examples. For $P^3$ use coefficient weights or an integral, and for matrices use the dot product of the entries.

## Solution

- There are infinitely many. For any positive $w_1, w_2$, the formula $\langle \mathbf{u}, \mathbf{v} \rangle = w_1u_1v_1 + w_2u_2v_2$ is an inner product on $R^2$, and different weights give different functions.
- One example besides the Euclidean space is $R^2$ with $\langle \mathbf{u}, \mathbf{v} \rangle = 2u_1v_1 + 3u_2v_2$.
- For $P^3$ with $\mathbf{p} = a_0 + a_1x + a_2x^2 + a_3x^3$ and $\mathbf{q} = b_0 + b_1x + b_2x^2 + b_3x^3$, define
  $$\langle \mathbf{p}, \mathbf{q} \rangle = a_0b_0 + 2a_1b_1 + 7a_2b_2 + 3a_3b_3.$$
  All weights are positive, so the four axioms hold. Another valid choice is $\langle \mathbf{p}, \mathbf{q} \rangle = \int_{-1}^{1} p(x)q(x)\,dx$.
- For $M^{2 \times 3}$, define $\langle A, B \rangle = \operatorname{trace}(A^T B) = \sum_{i,j} a_{ij}b_{ij}$, the sum of the products of corresponding entries. This is just the dot product on the six entries of the matrices, so symmetry, additivity and homogeneity are immediate, and $\langle A, A \rangle = \sum a_{ij}^2 \ge 0$ equals $0$ only when $A$ is the zero matrix.

In every case an inner product space consists of two components: a vector space and an inner product function on it.
