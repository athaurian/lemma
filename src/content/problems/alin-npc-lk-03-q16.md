---
id: "alin-npc-lk-03-q16"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 16
question_label: "B2"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-03-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2024／2025 Genap/Solusi LK3.pdf (p. 2-3)"
has_diagram: false
has_illegible: false
---

## Problem

2. Tentukan determinan matriks berikut ini dengan metode Kombinatorik.

$$A = \begin{bmatrix} 2 & 1 & 0 & 0 \\ 1 & 2 & 1 & 0 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & 1 & 2 \end{bmatrix}$$

Apakah aturan Sarrus dapat diterapkan untuk mencari nilai $\det(A)$? Mengapa demikian?

## Hint

Write $\det(A)$ as a sum over permutations. Only permutations that pick a nonzero entry from every row and column contribute.

## Solution

By the combinatorial formula,

$$\det(A) = \sum_{\sigma \in S_4} \operatorname{sgn}(\sigma)\, a_{1\sigma(1)}a_{2\sigma(2)}a_{3\sigma(3)}a_{4\sigma(4)}.$$

Most of the 24 permutations contain a zero factor. The only permutations that take nonzero entries from every row and column are:

| $\sigma$ | sign | elementary product | value |
| --- | --- | --- | --- |
| $(1,2,3,4)$ | $+$ | $2 \cdot 2 \cdot 2 \cdot 2$ | $16$ |
| $(1,2,4,3)$ | $-$ | $2 \cdot 2 \cdot 1 \cdot 1$ | $-4$ |
| $(1,3,2,4)$ | $-$ | $2 \cdot 1 \cdot 1 \cdot 2$ | $-4$ |
| $(2,1,3,4)$ | $-$ | $1 \cdot 1 \cdot 2 \cdot 2$ | $-4$ |
| $(2,1,4,3)$ | $+$ | $1 \cdot 1 \cdot 1 \cdot 1$ | $1$ |

Adding the signed products,

$$\det(A) = 16 - 4 - 4 - 4 + 1 = 5.$$

Aturan Sarrus cannot be applied. It is a shortcut that only works for $3 \times 3$ matrices, while $A$ is $4 \times 4$. The reason is that Sarrus reproduces the six signed elementary products of $S_3$, and a $4 \times 4$ matrix has 24 signed elementary products, so a diagonal-copying scheme cannot capture all of them.

## Rubric Notes

From the official answer key (Solusi LK3.pdf, Genap 2024/2025, item 2, 3 poin), verbatim:

> Aturan Sarrus tidak dapat digunakan untuk mencari determinan matriks A karena Aturan Sarrus hanya berlaku untuk matriks berukuran 3×3. Matriks A berukuran 4×4, sehingga metode ini tidak dapat diterapkan. Untuk matriks berukuran lebih dari 3×3, determinan harus dihitung menggunakan metode lain seperti ekspansi kofaktor atau operasi baris elementer.

The rubric states the determinant of its own $4 \times 4$ matrix as 9 (10 poin per method). The matrix in this problem is different, and its determinant is 5.
