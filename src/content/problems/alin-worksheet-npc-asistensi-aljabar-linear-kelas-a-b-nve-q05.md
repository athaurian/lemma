---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 5
question_label: "05"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
rubric_files: []
has_diagram: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 14)"
---

## Problem

$A$ berordo $4 \times 4$, terdapat basis $\mathbb{R}^4$ terdiri dari vektor-vektor eigen dari $A$, maka $A$ dapat didiagonalkan.

## Hint

Arrange the basis eigenvectors as the columns of a matrix $P$ and compute $AP$ column by column.

## Solution

**Benar** (true). Let $\{p_1, p_2, p_3, p_4\}$ be a basis of $\mathbb{R}^4$ consisting of eigenvectors of $A$, with $Ap_i = \lambda_i p_i$. Let $P$ be the matrix whose columns are $p_1, p_2, p_3, p_4$, which is invertible because its columns form a basis, and let $D = \mathrm{diag}(\lambda_1, \lambda_2, \lambda_3, \lambda_4)$.

The columns of $AP$ are $Ap_i = \lambda_i p_i$, while the columns of $PD$ are $\lambda_i p_i$ as well, since $D$ is diagonal. Therefore $AP = PD$, and multiplying by $P^{-1}$ on the left gives $P^{-1}AP = D$. Hence $A$ is diagonalizable.
