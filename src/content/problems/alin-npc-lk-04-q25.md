---
id: "alin-npc-lk-04-q25"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-gasal"
question_number: 25
question_label: "C2"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK4 (tidak wajib dikumpulkan)/LK04_VektorRVU_Rev01_Okt2025.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Himpunan yang terdiri atas 4 vektor di $\mathbb{R}^{6}$ merupakan himpunan yang bebas linear.

## Hint

Fewer vectors than the dimension does not guarantee independence. Try to build a dependent set of four vectors in $\mathbb{R}^{6}$.

## Solution

**SALAH.** Four vectors in $\mathbb{R}^{6}$ are not automatically linearly independent. For example, the set

$$\{(1,0,0,0,0,0),\ (0,1,0,0,0,0),\ (0,0,1,0,0,0),\ (1,1,0,0,0,0)\}$$

has four vectors, but the fourth equals the sum of the first two, so a nontrivial combination vanishes and the set is dependent. The set $\{\mathbf{e}_1,\dots,\mathbf{e}_4\}$ is independent, so both outcomes are possible. The statement would be guaranteed only for $n$ vectors in $\mathbb{R}^{n}$ that span the space, not for an arbitrary set of four vectors in $\mathbb{R}^{6}$.
