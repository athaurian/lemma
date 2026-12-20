---
id: "alin-npc-lk-02-q18"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 1
question_label: "B1"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Buktikan keempat pertanyaan di bawah ini jika berlaku atau berikan counter example jika tidak berlaku.

a. Meninjau sifat asosiatif suatu matriks, apakah operasi penjumlahan dan perkalian matriks bersifat asosiatif?
b. Apakah operasi transpose pada matriks memenuhi sifat distributif terhadap penjumlahan, yaitu $(A + B)^{T} = A^{T} + B^{T}$?
c. Apakah berlaku sifat komutatif antara transpose dan perkalian matriks, yaitu $(AB)^{T} = A^{T}B^{T}$?
d. Meninjau sifat perkalian skalar dengan matriks, apakah berlaku: $c(AB) = (cA)B = A(cB)$ untuk setiap skalar c?

## Hint

Prove the true identities entry by entry and disprove the false one with two small matrices.

## Solution

a. True for both operations. Addition: $((A+B)+C)_{ij} = (a_{ij}+b_{ij})+c_{ij} = a_{ij}+(b_{ij}+c_{ij}) = (A+(B+C))_{ij}$. Multiplication: when the products are defined,
$$((AB)C)_{ij} = \sum_k (AB)_{ik} c_{kj} = \sum_k \sum_l a_{il} b_{lk} c_{kj} = \sum_l a_{il} \sum_k b_{lk} c_{kj} = (A(BC))_{ij}.$$

b. True. For every entry,
$$((A+B)^T)_{ij} = (A+B)_{ji} = a_{ji} + b_{ji} = (A^T)_{ij} + (B^T)_{ij},$$
so $(A+B)^T = A^T + B^T$.

c. False in general. The correct rule is $(AB)^T = B^T A^T$. Counterexample:
$$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}.$$
Then $(AB)^T = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ while $A^T B^T = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$. (For non-square factors $A^T B^T$ may not even be defined while $AB$ is.)

d. True. For every entry,
$$(c(AB))_{ij} = c \sum_k a_{ik} b_{kj} = \sum_k (c a_{ik}) b_{kj} = ((cA)B)_{ij},$$
and likewise $\sum_k a_{ik} (c b_{kj}) = (A(cB))_{ij}$.
