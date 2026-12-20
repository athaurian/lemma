---
id: "alin-npc-lk-03-q12"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 12
question_label: "C6"
points: 3
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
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

Setiap himpunan yang bebas linear pasti ortogonal.

## Hint

Independence forbids one vector from being a multiple of another. Orthogonality is a stronger geometric condition. Look for a small independent set with a nonzero dot product.

## Solution

**SALAH.** In $\mathbb{R}^2$ the set $\left\{\begin{pmatrix} 1 \\ 0 \end{pmatrix}, \begin{pmatrix} 1 \\ 1 \end{pmatrix}\right\}$ is linearly independent, but the dot product of the two vectors is $1 \neq 0$, so the set is not orthogonal. Independence and orthogonality are different conditions: an orthogonal set of nonzero vectors is independent, but not every independent set is orthogonal.
