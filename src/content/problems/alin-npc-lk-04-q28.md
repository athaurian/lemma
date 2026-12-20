---
id: "alin-npc-lk-04-q28"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-gasal"
question_number: 28
question_label: "C5"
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

$\{\mathbf{x}\}$ merupakan subset dari ruang vektor $V$ yang hanya beranggotakan satu elemen, maka $\{\mathbf{x}\}$ pasti merupakan himpunan yang bebas linear.

## Hint

Test the case $\mathbf{x} = \mathbf{0}$ against the definition of linear independence.

## Solution

**SALAH.** It depends on $\mathbf{x}$. A finite set is linearly independent when $c_1\mathbf{x}_1 + \cdots + c_k\mathbf{x}_k = \mathbf{0}$ forces all $c_i = 0$.

- If $\mathbf{x} \neq \mathbf{0}$, then $c\mathbf{x} = \mathbf{0}$ implies $c = 0$, so $\{\mathbf{x}\}$ is independent.
- If $\mathbf{x} = \mathbf{0}$, then $1 \cdot \mathbf{0} = \mathbf{0}$ with coefficient $1 \neq 0$, so $\{\mathbf{0}\}$ is dependent.

Hence a singleton set is not always independent.
