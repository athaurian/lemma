---
id: "alin-npc-lk-03-q09"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 9
question_label: "C3"
points: 3
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/LK/LK3/LK3_RVURHKD_Rev02_April2026.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika $A$ merupakan matriks persegi dan $Ax = b$ memiliki tepat satu solusi, maka $\operatorname{Row}(A) = \operatorname{Coll}(A)$.

## Hint

For a square matrix, exactly one solution forces invertibility. What are the row and column spaces of an invertible matrix?

## Solution

**BENAR.** If $A$ is square and $Ax = b$ has exactly one solution, then $A$ is invertible: a singular square matrix has either no solution or infinitely many. An invertible $n \times n$ matrix has rank $n$, so $\operatorname{Row}(A)$ and $\operatorname{Coll}(A)$ are both all of $\mathbb{R}^n$, and they are equal. The caution is that the equality comes from invertibility, not from row space equalling column space in general: for $A = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}$ the two spaces are different lines.
