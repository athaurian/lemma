---
id: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Matriks Ortogonal, Proses Gram-Schmidt, Dekomposisi QR (Materi Ajar 6_3, Jan 2023)"
paper_slug: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1"
question_number: 1
question_label: "Contoh 8"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/22_Materi Ajar 6_3 RHKD Matriks Ortogonal Proses G-S Dekomposisi Jan2023 (1).pdf (p. 4-5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide example from the Ruang Hasil Kali Dalam (bagian 3) deck. No rubric or answer key exists."
  - "Part 3 prints the inner product as \"......\" and leaves it to the reader. The solution uses the coefficient inner product from Contoh 9."
  - "Item 1 spells \"ortogonal\" as \"orthogonal\" on the slide. Kept verbatim."
---

## Problem

Contoh 8:

1. $\{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ adalah himpunan orthogonal di $R^3$
2. $\{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ basis ortonormal di ruang Euclid $R^3$
3. $\{1, x, x^2, x^3\}$ basis ortogonal di $P^3$ dengan hasil kali dalam ...... (sebagai latihan)

## Hint

In $R^3$ two vectors are orthogonal exactly when their dot product is $0$, and a vector has norm $1$ exactly when it is a unit vector. For part 3, encode each polynomial by its coefficient vector and test orthogonality there.

## Solution

1. $\mathbf{i}\cdot\mathbf{j} = 0$, $\mathbf{i}\cdot\mathbf{k} = 0$, and $\mathbf{j}\cdot\mathbf{k} = 0$, so every pair of distinct vectors is orthogonal. Hence $\{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ is an orthogonal set.

2. Each vector is a unit vector and the set is orthogonal, hence it is orthonormal. Every $(a,b,c) \in R^3$ equals $a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$, so the set spans $R^3$, and an orthonormal spanning set is a basis.

3. Take the coefficient inner product $\langle p, q \rangle = a_0b_0 + a_1b_1 + a_2b_2 + a_3b_3$ (the one used in Contoh 9), since the source leaves it open. Then $1, x, x^2, x^3$ correspond to the four standard vectors of $R^4$, which are pairwise orthogonal and nonzero, hence an orthogonal basis of the 4-dimensional $P^3$.
