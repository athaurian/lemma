---
id: "alin-npc-lk-02-q05"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 5
question_label: "B5"
points: 5
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Jawablah pertanyaan-pertanyaan di bawah ini!

Misalkan $V$ adalah suatu ruang vektor umum.

a. (2 poin) Apa yang dimaksud dengan pernyataan bahwa "operasi penjumlahan pada $V$ bersifat tertutup"?
b. (3 poin) Bagaimana dengan sifat tertutup terhadap operasi pengurangan pada $V$? Apakah operasi pengurangan memiliki sifat tertutup pada $V$? Jelaskan!

## Hint

Closure means that the result of the operation stays inside the same set. Express subtraction through addition and scalar multiplication.

## Solution

a. The statement means that for every $u, v \in V$ the sum $u + v$ is again an element of $V$. The operation of addition never produces a result outside $V$.

b. Yes, subtraction is also closed on $V$. By definition $u - v = u + (-v)$, and $-v = (-1)v \in V$ because $V$ is closed under scalar multiplication. Then $u + (-v) \in V$ because $V$ is closed under addition. Hence $u - v \in V$ for all $u, v \in V$.

A caution about subsets: for a nonempty subset $W$ of a vector space, closure under subtraction alone gives closure under addition and the existence of $-w$, but it does not force closure under multiplication by arbitrary scalars (for example $\mathbb{Z} \subset \mathbb{R}$ is closed under subtraction but is not a subspace). For the whole vector space $V$ the scalar closure is part of the axioms, so subtraction is closed.
