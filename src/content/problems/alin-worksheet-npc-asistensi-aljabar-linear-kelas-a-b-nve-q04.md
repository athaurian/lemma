---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 4
question_label: "04"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 12)"
---

## Problem

$A$ berordo $7 \times 7$ dan mempunyai 7 nilai eigen berbeda, maka $A$ dapat didiagonalkan.

## Hint

For a repeated eigenvalue there may be too few independent eigenvectors. What happens when no eigenvalue is repeated?

## Solution

**Benar** (true). By Theorem 7.6, if $A_{n \times n}$ has $n$ distinct eigenvalues, then $A$ is diagonalizable.

Indeed, for every eigenvalue $\lambda$ one has $1 \le \dim E_\lambda \le m_a(\lambda)$, where $m_a$ is the algebraic multiplicity. With 7 distinct eigenvalues of a $7 \times 7$ matrix, each algebraic multiplicity is 1, so each geometric multiplicity equals 1 as well. By Theorem 7.4, $A$ is diagonalizable exactly when geometric and algebraic multiplicities agree for every eigenvalue, which is true here.

If any of the seven eigenvalues are non-real, the same argument shows diagonalizability over $\mathbb{C}$. Over $\mathbb{R}$ one reads the eigenvalues as real.
