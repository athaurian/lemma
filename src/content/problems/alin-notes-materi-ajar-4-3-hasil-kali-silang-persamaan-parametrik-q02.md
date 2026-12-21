---
id: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 4.3 Hasil Kali Silang, Persamaan Parametrik"
paper_slug: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik"
question_number: 2
question_label: "Contoh 4"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_3 Hasil Kali Silang, Persamaan Parametrik.pdf (p. 11)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 4: hasil kali skalar tripel

Diberikan $\mathbf{a} = 3\mathbf{i} - 2\mathbf{j} + 5\mathbf{k}$, $\mathbf{b} = \mathbf{i} + 4\mathbf{j} - 4\mathbf{k}$, $\mathbf{c} = 3\mathbf{j} + 2\mathbf{k}$, maka hitunglah $\mathbf{a}\cdot(\mathbf{b} \times \mathbf{c})$, $\mathbf{c}\cdot(\mathbf{a} \times \mathbf{b})$, dan $\mathbf{b}\cdot(\mathbf{c} \times \mathbf{a})$.

## Hint

The triple scalar product is the determinant whose rows are the three vectors, so each of the three products is one $3 \times 3$ determinant. A cyclic reordering of the rows leaves the determinant unchanged.

## Solution

In components, $\mathbf{a} = (3, -2, 5)$, $\mathbf{b} = (1, 4, -4)$, and $\mathbf{c} = (0, 3, 2)$. Expand each determinant along its first row.

For $\mathbf{a}\cdot(\mathbf{b} \times \mathbf{c})$:

$$\begin{aligned} \begin{vmatrix} 3 & -2 & 5 \\ 1 & 4 & -4 \\ 0 & 3 & 2 \end{vmatrix} &= 3(4 \cdot 2 - (-4) \cdot 3) - (-2)(1 \cdot 2 - (-4) \cdot 0) + 5(1 \cdot 3 - 4 \cdot 0) \\ &= 3(8 + 12) + 2(2) + 5(3) = 60 + 4 + 15 = 79 \end{aligned}$$

For $\mathbf{c}\cdot(\mathbf{a} \times \mathbf{b})$:

$$\begin{aligned} \begin{vmatrix} 0 & 3 & 2 \\ 3 & -2 & 5 \\ 1 & 4 & -4 \end{vmatrix} &= 0 - 3(3 \cdot (-4) - 5 \cdot 1) + 2(3 \cdot 4 - (-2) \cdot 1) \\ &= -3(-17) + 2(14) = 51 + 28 = 79 \end{aligned}$$

For $\mathbf{b}\cdot(\mathbf{c} \times \mathbf{a})$:

$$\begin{aligned} \begin{vmatrix} 1 & 4 & -4 \\ 0 & 3 & 2 \\ 3 & -2 & 5 \end{vmatrix} &= 1(3 \cdot 5 - 2 \cdot (-2)) - 4(0 \cdot 5 - 2 \cdot 3) + (-4)(0 \cdot (-2) - 3 \cdot 3) \\ &= 19 - 4(-6) - 4(-9) = 19 + 24 + 36 = 79 \end{aligned}$$

All three products equal $79$, which illustrates the cyclic identity $\mathbf{a}\cdot(\mathbf{b} \times \mathbf{c}) = \mathbf{c}\cdot(\mathbf{a} \times \mathbf{b}) = \mathbf{b}\cdot(\mathbf{c} \times \mathbf{a})$.
