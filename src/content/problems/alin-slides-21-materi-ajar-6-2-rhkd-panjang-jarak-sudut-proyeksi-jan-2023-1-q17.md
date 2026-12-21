---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 17
question_label: "Contoh 3.4"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 31)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide has a small coordinate-axis drawing for the standard basis. It carries no problem data, so no diagram is reproduced."
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 3.4:

1\. $\{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ basis ortonormal di ruang Euclid $R^3$.

2\. Definisikan ruang hasil kali dalam sehingga himpunan berikut ortonormal:
$$\{1, x, x^2, x^3\}$$

## Hint

For part 1 check that the pairwise dot products are zero and that each vector has length 1. For part 2 arrange $\langle x^i, x^j \rangle = 0$ for $i \neq j$ and $\langle x^i, x^i \rangle = 1$.

## Solution

1\. The vectors $\mathbf{i}$, $\mathbf{j}$, and $\mathbf{k}$ are pairwise orthogonal under the dot product, and each has norm $1$. The set spans $R^3$, so it is an orthonormal basis.

2\. On $P^3$ define
$$\langle \mathbf{p}, \mathbf{q} \rangle = a_0b_0 + a_1b_1 + a_2b_2 + a_3b_3$$
for $\mathbf{p} = a_0 + a_1x + a_2x^2 + a_3x^3$ and $\mathbf{q} = b_0 + b_1x + b_2x^2 + b_3x^3$. This is an inner product, the coefficient dot product. For the monomials $\langle x^i, x^j \rangle = 1$ when $i = j$ and $0$ otherwise, so $\{1, x, x^2, x^3\}$ is orthonormal. It is also a basis of $P^3$.
