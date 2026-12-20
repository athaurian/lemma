---
id: "alin-npc-lk-02-q01"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 1
question_label: "B1"
points: 6
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Buktikan ketiga pertanyaan di bawah ini jika berlaku atau berikan counter example jika tidak berlaku.

a. (2 poin) Apakah penjumlahan dan perkalian matriks bersifat distributif kiri (yaitu $A(B + C) = AB + AC$ untuk setiap matriks A, B, dan C yang dapat dikalikan)?

b. (2 poin) Apakah berlaku sifat komutatif antara transpose dan perkalian matriks, yaitu $(AB)^{T} = A^{T}B^{T}$?

c. (2 poin) Apakah untuk setiap matriks A dan B, berlaku $(A + B)^{2} = A^{2} + 2AB + B^{2}$?

## Hint

Check each identity entry by entry. When an identity fails, two small non-commuting matrices are enough to disprove it.

## Solution

a. True. Suppose $B$ and $C$ are $m \times n$ and $A$ is $r \times m$, so every product exists and both sides are $r \times n$. For each entry,
$$(A(B+C))_{ij} = \sum_{k=1}^{m} a_{ik}(b_{kj} + c_{kj}) = \sum_{k=1}^{m} a_{ik}b_{kj} + \sum_{k=1}^{m} a_{ik}c_{kj} = (AB)_{ij} + (AC)_{ij},$$
hence $A(B+C) = AB + AC$.

b. False in general. The correct identity is $(AB)^T = B^T A^T$. Counterexample:
$$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}.$$
Then $AB = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, so $(AB)^T = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$, while
$$A^T B^T = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}.$$
The two matrices differ.

c. False in general. Expanding,
$$(A+B)^2 = A^2 + AB + BA + B^2,$$
which equals $A^2 + 2AB + B^2$ only when $AB = BA$. Counterexample:
$$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}.$$
Here $A+B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ and $(A+B)^2 = I_2$, while $A^2 = B^2 = 0$ and $2AB = \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}$, so $A^2 + 2AB + B^2 = \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix} \neq I_2$.
