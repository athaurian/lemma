---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 11
question_label: "Pre-test"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide pre-test from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Pre-test

Jawablah pertanyaan-pertanyaan berikut ini:

1. Apa beda definisi ruang vektor dan ruang hasil kali dalam?
2. Berikan 10 contoh fungsi hasil kali dalam di $R^2$
3. Berapa panjang vektor $(1, 2)$?
4. Berapakah jarak vektor $(1, 0)$ ke $(1, 1)$?

## Hint

A vector space supplies addition and scalar multiplication, while an inner product space adds one extra function. For the examples, any positive weights give an inner product. The last two items use the Euclidean norm.

## Solution

1. A vector space is a set with addition and scalar multiplication satisfying the vector-space axioms. An inner product space is a vector space together with an inner product $\langle \mathbf{u}, \mathbf{v} \rangle$, which is symmetric, linear in each argument, and positive definite. The inner product induces a length, a distance, and an angle, which a bare vector space does not have.
2. Ten examples on $R^2$ are the weighted dot products $\langle \mathbf{a}, \mathbf{b} \rangle = w_1a_1b_1 + w_2a_2b_2$ with positive weights, for example $(w_1, w_2) = (1,1)$, $(2,1)$, $(1,2)$, $(2,3)$, $(3,2)$, $(3,1)$, $(1,3)$, $(4,1)$, $(1,4)$, $(5,2)$. More generally every $\langle \mathbf{a}, \mathbf{b} \rangle = \mathbf{a}^T M \mathbf{b}$ with $M$ symmetric positive definite works.
3. $\lVert (1,2) \rVert = \sqrt{1^2+2^2} = \sqrt{5}$.
4. $d((1,0),(1,1)) = \lVert (1,0)-(1,1) \rVert = \lVert (0,-1) \rVert = 1$.
