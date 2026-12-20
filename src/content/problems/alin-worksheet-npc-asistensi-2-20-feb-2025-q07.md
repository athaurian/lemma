---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q07"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 7
question_label: "Slide 16"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-2-20-feb-2025-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 16)"
rubric_files: []
has_diagram: false
---

## Problem

Didefinisikan
$$A = \begin{pmatrix} x & -5 & x + 2 \\ 0 & x^2 & 0 \\ 0 & 0 & x^2 - 1 \end{pmatrix}$$
Matriks $A$ tidak memiliki invers jika $x$ bernilai:

## Hint

The matrix is lower triangular, so its determinant is the product of the diagonal entries. A square matrix is singular exactly when that product is zero.

## Solution

Because $A$ is lower triangular, its determinant is the product of the diagonal entries:
$$\det(A) = x \cdot x^2 \cdot (x^2 - 1) = x^3(x-1)(x+1).$$

A square matrix has no inverse exactly when its determinant is zero, so we solve $x^3(x-1)(x+1) = 0$, which gives
$$x = 0, \quad x = 1, \quad \text{atau} \quad x = -1.$$

So $A$ has no inverse exactly when $x \in \{0, 1, -1\}$.