---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 19
question_label: "Contoh 3.4"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the lecture notes. No rubric or answer key file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

1. Tunjukkan bahwa $\{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ basis ortonormal di ruang Euclid $R^3$
2. Definisikan ruang hasil kali dalam sehingga himpunan berikut ortonormal
   $$\{1, x, x^2, x^3\}.$$

## Hint

For item 1 use $\mathbf{i} = (1,0,0)$, $\mathbf{j} = (0,1,0)$ and $\mathbf{k} = (0,0,1)$. For item 2 write each polynomial as a coefficient vector $(a_0,a_1,a_2,a_3)$ and use the dot product of those vectors.

## Solution

1. $\mathbf{i} = (1,0,0)$, $\mathbf{j} = (0,1,0)$, $\mathbf{k} = (0,0,1)$. Each has length $1$, and $\mathbf{i}\cdot\mathbf{j} = \mathbf{i}\cdot\mathbf{k} = \mathbf{j}\cdot\mathbf{k} = 0$, so the set is orthogonal and every vector has norm $1$, hence it is orthonormal. It also spans $R^3$ because $(a,b,c) = a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$, so it is a basis.

2. $\{1, x, x^2, x^3\}$ is the standard basis of $P^3$. For $p = a_0 + a_1x + a_2x^2 + a_3x^3$ and $q = b_0 + b_1x + b_2x^2 + b_3x^3$ define
   $$\langle p, q\rangle = a_0b_0 + a_1b_1 + a_2b_2 + a_3b_3.$$
   This satisfies the inner product axioms because it is the dot product of the coefficient vectors. Then $\langle x^i, x^j\rangle = 1$ if $i = j$ and $0$ if $i \neq j$, so the set is orthonormal by construction.
