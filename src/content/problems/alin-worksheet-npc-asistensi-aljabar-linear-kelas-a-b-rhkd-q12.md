---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q12"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 12
question_label: "NO 12"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 23-24)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$x$ elemen Null$(A)$, $y$ vektor di Row$(A)$, apa kesimpulanmu?

## Hint

Express $y$ as $A^{T}c$ and compute $\langle x,y\rangle = y^{T}x$. Use $Ax = 0$.

## Solution

**Conclusion: $x$ and $y$ are orthogonal to each other**, that is, $\langle x,y\rangle = 0$.

Since $y \in \operatorname{Row}(A) = \operatorname{Col}(A^{T})$, write $y = A^{T}c$ for a suitable vector $c$. Since $x \in \operatorname{Null}(A)$, $Ax = 0$. Then
$$\langle x,y\rangle = y^{T}x = (A^{T}c)^{T}x = c^{T}Ax = c^{T}0 = 0.$$
This proves $x \perp y$. The argument also gives $\operatorname{Null}(A) = \operatorname{Row}(A)^{\perp}$, because both are subspaces of $\mathbb{R}^n$ of dimension $n - \operatorname{rank}(A)$.
