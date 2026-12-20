---
id: "alin-npc-lk-03-q11"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 11
question_label: "C5"
points: 3
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/LK/LK3/LK3_RVURHKD_Rev02_April2026.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Misalkan $V$ adalah ruang vektor, maka fungsi hasil kali dalam memetakan $V$ ke $R$.

## Hint

Count the arguments of an inner product: how many vectors does it consume?

## Solution

**SALAH.** An inner product on $V$ is a function $\langle \cdot, \cdot \rangle : V \times V \to \mathbb{R}$: it takes two vectors and returns one real number. It does not map $V$ to $\mathbb{R}$. The related statement that is true is that for a fixed $u \in V$ the map $v \mapsto \langle u, v \rangle$ goes from $V$ to $\mathbb{R}$.
