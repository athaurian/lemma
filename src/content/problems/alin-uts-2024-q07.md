---
id: "alin-uts-2024-q07"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Benar"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 17-18)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Benar/Salah) Untuk setiap matriks persegi A, determinan dari A sama dengan determinan dari transposenya

## Hint

Write the determinant as a cofactor expansion and note that transposing swaps rows with columns.

## Solution

**Benar.**

For $A = (a_{ij})$ of order $n$, the determinant is
$$\det(A) = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma)\, a_{1\sigma(1)} a_{2\sigma(2)} \cdots a_{n\sigma(n)}.$$
The entry $a_{i\sigma(i)}$ of $A$ is the entry in row $\sigma(i)$ and column $i$ of $A^{T}$, so the same sum, with the same signs, is exactly $\det(A^{T})$. Hence $\det(A) = \det(A^{T})$ for every square matrix. Equivalently, the cofactor expansion along a row of $A$ is the expansion along the corresponding column of $A^{T}$.