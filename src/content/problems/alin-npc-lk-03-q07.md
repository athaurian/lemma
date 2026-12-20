---
id: "alin-npc-lk-03-q07"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 7
question_label: "C1"
points: 3
language: "id"
topics:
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
  - "npc-guide/semester-2/Alin/LK/LK3/LK3_RVURHKD_Rev02_April2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$\{2x + x^2, 2x^2 + x^3\}$ merupakan subhimpunan dari $P^3$ yang bergantung linear.

## Hint

The answer is Benar or Salah. Two vectors are dependent exactly when one is a scalar multiple of the other, so compare their coefficients.

## Solution

**SALAH.** The set is linearly independent, not dependent. Suppose $k_1(2x + x^2) + k_2(2x^2 + x^3) = 0$. Comparing coefficients of $x$, $x^2$, and $x^3$ gives $2k_1 = 0$, $k_1 + 2k_2 = 0$, and $k_2 = 0$, which forces $k_1 = k_2 = 0$. The two polynomials do not span a dependence, and in the coordinate basis $\{1, x, x^2, x^3\}$ of $P^3$ they are $(0, 2, 1, 0)$ and $(0, 0, 2, 1)$, two vectors of rank 2. A scalar multiple is impossible because $2x^2 + x^3$ has an $x^3$ term and $2x + x^2$ does not.
