---
id: "alin-npc-lk-03-q08"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 8
question_label: "C2"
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

Matriks $A$ ekuivalen baris dengan matriks $B$, maka $\operatorname{Coll}(A) = \operatorname{Coll}(B)$.

## Hint

Row operations preserve the row space and the null space. Ask what happens to the column space with a single row swap.

## Solution

**SALAH.** Row equivalence does not preserve the column space. Take $A = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$, which is obtained from $A$ by one row swap. Then $\operatorname{Coll}(A) = \operatorname{span}\{(1,0)\}$ and $\operatorname{Coll}(B) = \operatorname{span}\{(0,1)\}$, so the column spaces differ. What row operations do preserve is the row space, the null space, and the rank, and with them the dimension of the column space.
