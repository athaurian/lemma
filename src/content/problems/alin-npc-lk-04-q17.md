---
id: "alin-npc-lk-04-q17"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-gasal"
question_number: 17
question_label: "B2"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK4 (tidak wajib dikumpulkan)/LK04_VektorRVU_Rev01_Okt2025.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Apa yang dimaksud dengan pernyataan bahwa "operasi penjumlahan pada himpunan semua vektor pada $\mathbb{R}^{3}$ bersifat tertutup"? Bagaimana dengan sifat tertutup terhadap operasi pengurangan pada himpunan semua vektor pada $\mathbb{R}^{3}$? Apakah operasi pengurangan memiliki sifat tertutup pada himpunan semua vektor pada $\mathbb{R}^{3}$? Jelaskan!

## Hint

Closure means that combining any two elements of the set with the operation never leaves the set. Subtraction is addition with the additive inverse.

## Solution

**Closure under addition.** The statement means that for every pair $\mathbf{u}, \mathbf{v} \in \mathbb{R}^{3}$, the sum $\mathbf{u} + \mathbf{v}$ is again an element of $\mathbb{R}^{3}$. Writing the vectors componentwise,

$$(u_1,u_2,u_3) + (v_1,v_2,v_3) = (u_1 + v_1, u_2 + v_2, u_3 + v_3),$$

which is an ordered triple of real numbers, hence a vector in $\mathbb{R}^{3}$. So $\mathbb{R}^{3}$ is closed under addition.

**Subtraction.** Subtraction is defined by $\mathbf{u} - \mathbf{v} = \mathbf{u} + (-\mathbf{v})$. Since $-\mathbf{v} = (-1)\mathbf{v} \in \mathbb{R}^{3}$ and $\mathbb{R}^{3}$ is closed under scalar multiplication and under addition, the difference is again in $\mathbb{R}^{3}$:

$$(u_1,u_2,u_3) - (v_1,v_2,v_3) = (u_1 - v_1, u_2 - v_2, u_3 - v_3) \in \mathbb{R}^{3}.$$

So yes, subtraction also has the closure property on $\mathbb{R}^{3}$. The key point is that the result of each operation is still an ordered triple of real numbers.
