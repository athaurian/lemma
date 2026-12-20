---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 9
question_label: "NO 09"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Benar"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 17-18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The statement is transcribed verbatim, including the slide's 'pasi' for 'pasti'."
---

## Problem

Setiap himpunan ortonormal pasi bebas linear.

## Hint

Assume a linear combination equals the zero vector and take the inner product with one of the basis vectors.

## Solution

**Benar.**

Let $\{v_1,\dots,v_n\}$ be orthonormal, so $\langle v_i,v_j\rangle = 0$ for $i \ne j$ and $\langle v_i,v_i\rangle = 1$. Suppose
$$c_1v_1 + \cdots + c_nv_n = 0.$$
Take the inner product with $v_k$:
$$0 = \langle 0, v_k\rangle = \left\langle \sum_{i=1}^{n} c_iv_i, v_k\right\rangle = \sum_{i=1}^{n} c_i\langle v_i,v_k\rangle = c_k\langle v_k,v_k\rangle = c_k.$$
Since this is true for every $k$, $c_1 = \cdots = c_n = 0$, which means the set is linearly independent.
