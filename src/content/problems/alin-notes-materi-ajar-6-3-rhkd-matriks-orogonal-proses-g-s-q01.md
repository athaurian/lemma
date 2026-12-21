---
id: "alin-notes-materi-ajar-6-3-rhkd-matriks-orogonal-proses-g-s-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.3 RHKD Matriks Ortogonal, Proses G-S"
paper_slug: "alin-notes-materi-ajar-6-3-rhkd-matriks-orogonal-proses-g-s"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_3 RHKD Matriks Orogonal, Proses G-S.pdf (p. 4-5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Part 3 prints the inner product as \"......\" (left to the reader); the solution uses the coefficient inner product from Contoh 9."
---

## Problem

Contoh 8:

1. $\{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ adalah himpunan orthogonal di $R^3$
2. $\{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ basis ortonormal di ruang Euclid $R^3$
3. $\{1, x, x^2, x^3\}$ basis ortogonal di $P^3$ dengan hasil kali dalam $\ldots$ (sebagai latihan)

## Hint

In $R^3$ two vectors are orthogonal exactly when their dot product is $0$, and a vector has norm $1$ exactly when it is a unit vector. For part 3, encode each polynomial by its coefficient vector and test orthogonality there.

## Solution

1. $\mathbf{i}\cdot\mathbf{j} = 0$, $\mathbf{i}\cdot\mathbf{k} = 0$, and $\mathbf{j}\cdot\mathbf{k} = 0$, so every pair of distinct vectors is orthogonal. Hence $\{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ is an orthogonal set.

2. Each vector is a unit vector, $\|\mathbf{i}\| = \|\mathbf{j}\| = \|\mathbf{k}\| = 1$, and the set is orthogonal, so it is orthonormal. Every $(a,b,c) \in R^3$ equals $a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$, so the set also spans $R^3$. An orthonormal spanning set is a basis, so $\{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ is an orthonormal basis. Orthonormality alone is not enough to be a basis, for example $\{(1,0,0),(0,0,1)\}$ is orthonormal in $R^3$ but is not a basis.

3. The source does not specify the inner product. Take the coefficient inner product $\langle p, q \rangle = a_0b_0 + a_1b_1 + a_2b_2 + a_3b_3$ (the one used in Contoh 9). Then $1, x, x^2, x^3$ correspond to $(1,0,0,0)$, $(0,1,0,0)$, $(0,0,1,0)$, $(0,0,0,1)$, which are pairwise orthogonal and nonzero. Since $\dim P^3 = 4$, four pairwise orthogonal nonzero vectors are linearly independent, so they form an orthogonal basis of $P^3$.
