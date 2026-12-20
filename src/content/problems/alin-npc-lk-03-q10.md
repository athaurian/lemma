---
id: "alin-npc-lk-03-q10"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 10
question_label: "C4"
points: 3
language: "id"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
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

$u$ merupakan solusi SPL $Ax = 0$, maka $u \cdot v = 0$ untuk setiap vektor $v$ di $\operatorname{Coll}(A)$.

## Hint

A solution of $Ax = 0$ is orthogonal to the rows of $A$, not to its columns. Try a small non-symmetric matrix.

## Solution

**SALAH.** The solution $u$ lies in $\operatorname{Null}(A)$, which is orthogonal to $\operatorname{Row}(A)$, not to $\operatorname{Coll}(A)$. A counterexample is $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$. The vector $u = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ satisfies $Au = 0$, and $v = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ is the first column of $A$, so $v \in \operatorname{Coll}(A)$. But $u \cdot v = 1 \neq 0$. The correct statement is that $u \cdot v = 0$ for every $v \in \operatorname{Row}(A)$.
