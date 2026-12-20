---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q13"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 13
question_label: "Slide 28"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-2-20-feb-2025-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 28)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui matriks
$$A = \begin{bmatrix} 0 & 1 & 0 \\ 2 & 1 & 6 \\ 3 & 1 & 6 \end{bmatrix}$$
dan sistem persamaan linear
$$Ax = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}.$$
Selesaikan sistem persamaan tersebut dengan menggunakan invers matriks.

## Hint

Compute $\det(A)$ and the adjugate, then multiply $A^{-1}$ by the right-hand side.

## Solution

Expanding along the first row,
$$\det(A) = 0 - 1\begin{vmatrix} 2 & 6 \\ 3 & 6 \end{vmatrix} + 0 = -(12 - 18) = 6.$$

The cofactor matrix is
$$C = \begin{bmatrix} 0 & 6 & -1 \\ -6 & 0 & 3 \\ 6 & 0 & -2 \end{bmatrix},$$
so
$$A^{-1} = \frac{1}{6} C^T = \frac{1}{6}\begin{bmatrix} 0 & -6 & 6 \\ 6 & 0 & 0 \\ -1 & 3 & -2 \end{bmatrix} = \begin{bmatrix} 0 & -1 & 1 \\ 1 & 0 & 0 \\ -1/6 & 1/2 & -1/3 \end{bmatrix}.$$

Then
$$x = A^{-1}\begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 0 - 2 + 3 \\ 1 + 0 + 0 \\ -1/6 + 1 - 1 \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \\ -1/6 \end{bmatrix}.$$

Check: $Ax = (1,\ 2 + 1 - 1,\ 3 + 1 - 1)^T = (1,2,3)^T$, as required.