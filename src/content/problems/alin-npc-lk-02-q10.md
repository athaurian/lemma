---
id: "alin-npc-lk-02-q10"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 10
question_label: "C2"
points: 3
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$(A^{T})^{-1} = (A^{-1})^{T}$"
  - key: "b"
    text: "$A(A^{T}(AA^{T})^{-1}) = I$"
  - key: "c"
    text: "$(AA^{T})^{-1} = (A^{T})^{-1}A^{-1}$"
  - key: "d"
    text: "$AA^{T} = A^{T}A$"
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks persegi $A$ sedemikian hingga $A^{T}A$ mempunyai inverse, maka pernyataan berikut benar, kecuali..

a. $(A^{T})^{-1} = (A^{-1})^{T}$

b. $A(A^{T}(AA^{T})^{-1}) = I$

c. $(AA^{T})^{-1} = (A^{T})^{-1}A^{-1}$

d. $AA^{T} = A^{T}A$

## Hint

If $A^T A$ is invertible and $A$ is square, then $A$ itself is invertible. Apply the usual inverse rules to each option.

## Solution

Because $A$ is square and $A^T A$ is invertible, $A$ has full rank, hence $A$ is invertible and so is $A^T$.

a. True: $(A^T)^{-1} = (A^{-1})^T$ follows from $A^T (A^{-1})^T = (A^{-1}A)^T = I^T = I$.
b. True: $A(A^T(AA^T)^{-1}) = (AA^T)(AA^T)^{-1} = I$.
c. True: $(AA^T)^{-1} = (A^T)^{-1}A^{-1}$ by the rule $(PQ)^{-1} = Q^{-1}P^{-1}$ with $P = A$ and $Q = A^T$.
d. False in general. For $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$,
$$AA^T = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}, \qquad A^TA = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix},$$
which are different, even though $A^TA$ is invertible.

Therefore the exception is d.
