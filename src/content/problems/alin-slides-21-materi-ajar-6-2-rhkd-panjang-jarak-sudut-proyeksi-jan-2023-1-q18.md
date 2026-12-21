---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 18
question_label: "Contoh 3.5"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 32)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 3.5: Himpunan orthogonal di $R^3$

- Di ruang Euclid $R^3$, $B = \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ orthogonal. Masing-masing vektor di $B$ mempunyai panjang 1, maka $B$ ortonormal.
- Di ruang Euclid $R^3$, $S = \{(1, 1, 1), (-1, 1, 1)\}$ TIDAK ortogonal.
- Di ruang hasil kali dalam $R^3$ dengan hasil kali dalam $\langle \mathbf{a}, \mathbf{b} \rangle = 2a_1b_1 + a_2b_2 + a_3b_3$ maka $S = \{(1, 1, 1), (-1, 1, 1)\}$ ortogonal.

## Hint

A set is orthogonal when every pair of distinct vectors has inner product zero. It is orthonormal when, in addition, every vector has norm 1. Compute $S$ pairwise once with the Euclidean dot product and once with the weighted product.

## Solution

- $B = \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$: the pairwise dot products are $\mathbf{i}\cdot\mathbf{j} = \mathbf{j}\cdot\mathbf{k} = \mathbf{i}\cdot\mathbf{k} = 0$, and each vector has length $1$. So $B$ is orthogonal and also orthonormal.
- $S$ in Euclidean $R^3$: $(1,1,1)\cdot(-1,1,1) = -1+1+1 = 1 \neq 0$, so $S$ is not orthogonal.
- $S$ with $\langle \mathbf{a}, \mathbf{b} \rangle = 2a_1b_1 + a_2b_2 + a_3b_3$: $\langle (1,1,1), (-1,1,1) \rangle = 2\cdot 1\cdot(-1) + 1\cdot 1 + 1\cdot 1 = -2+1+1 = 0$, so $S$ is orthogonal under this inner product.

The same set can be orthogonal in one inner product and not in another.
