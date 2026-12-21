---
id: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Matriks Ortogonal, Proses Gram-Schmidt, Dekomposisi QR (Materi Ajar 6_3, Jan 2023)"
paper_slug: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1"
question_number: 2
question_label: "Contoh 9"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/22_Materi Ajar 6_3 RHKD Matriks Ortogonal Proses G-S Dekomposisi Jan2023 (1).pdf (p. 6)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Lecture slide example from the Ruang Hasil Kali Dalam (bagian 3) deck. No rubric or answer key exists."
  - "The slide writes the norms as ||v_i|| = <v_i, v_i> without the square root. The values are 1 either way."
---

## Problem

Contoh basis ortonormal di $P^3$, $B = \{1, x, x^2, x^3\}$ dengan hasil kali dalam:

$$\langle \mathbf{p}, \mathbf{q} \rangle = a_0b_0 + a_1b_1 + a_2b_2 + a_3b_3$$

Bukti:

## Hint

Replace every polynomial by its coefficient vector $(a_0, a_1, a_2, a_3)$. The given inner product is the ordinary dot product of coefficient vectors, so orthonormality reduces to a check on the four standard vectors of $R^4$.

## Solution

Write $v_1 = 1$, $v_2 = x$, $v_3 = x^2$, $v_4 = x^3$. Their coefficient vectors are

$$v_1 \leftrightarrow (1,0,0,0), \quad v_2 \leftrightarrow (0,1,0,0), \quad v_3 \leftrightarrow (0,0,1,0), \quad v_4 \leftrightarrow (0,0,0,1).$$

For $i \neq j$ the coefficient vectors have no common nonzero position, so

$$\langle v_i, v_j \rangle = 0.$$

For each $i$,

$$\langle v_i, v_i \rangle = 1, \qquad \text{so} \qquad \|v_i\| = \sqrt{\langle v_i, v_i \rangle} = 1.$$

The vectors are pairwise orthogonal and all have norm $1$, hence $B$ is orthonormal. It has 4 vectors in the 4-dimensional space $P^3$, which makes it an orthonormal basis of $P^3$.
