---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q03"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 3
question_label: "Slide 7"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-2-20-feb-2025-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 7)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The displayed A^{-1} on the source solution slides does not equal the true inverse, and its displayed arithmetic is wrong, but the final answer (4,9,1) is correct."
---

## Problem

Diketahui matriks $A$ sebagai matriks koefisien dalam sistem persamaan linear (SPL) $Ax = b$, dengan
$$A = \begin{bmatrix} -3 & 2 & 1 \\ 0 & 0 & 1 \\ 2 & 1 & -3 \end{bmatrix}$$
dan
$$b = \begin{bmatrix} 7 \\ 1 \\ 14 \end{bmatrix}.$$
Selesaikan SPL tersebut dengan invers matriks.
jawab dengan format berikut: (a,b,c) contoh (1,0,-2)

## Hint

Compute $\det(A)$ first, then the adjugate. Then use $A^{-1} = \operatorname{adj}(A)/\det(A)$ to get $x = A^{-1}b$.

## Solution

Expanding along the first row,
$$\det(A) = -3\begin{vmatrix} 0 & 1 \\ 1 & -3 \end{vmatrix} - 2\begin{vmatrix} 0 & 1 \\ 2 & -3 \end{vmatrix} + 1\begin{vmatrix} 0 & 0 \\ 2 & 1 \end{vmatrix} = -3(-1) - 2(-2) + 0 = 7.$$

The cofactor matrix is
$$C = \begin{bmatrix} -1 & 2 & 0 \\ 7 & 7 & 7 \\ 2 & 3 & 0 \end{bmatrix},$$
so the adjugate is
$$\operatorname{adj}(A) = C^T = \begin{bmatrix} -1 & 7 & 2 \\ 2 & 7 & 3 \\ 0 & 7 & 0 \end{bmatrix}$$
and
$$A^{-1} = \frac{1}{7}\begin{bmatrix} -1 & 7 & 2 \\ 2 & 7 & 3 \\ 0 & 7 & 0 \end{bmatrix} = \begin{bmatrix} -1/7 & 1 & 2/7 \\ 2/7 & 1 & 3/7 \\ 0 & 1 & 0 \end{bmatrix}.$$

Therefore
$$x = A^{-1}b = \begin{bmatrix} -1/7 & 1 & 2/7 \\ 2/7 & 1 & 3/7 \\ 0 & 1 & 0 \end{bmatrix}\begin{bmatrix} 7 \\ 1 \\ 14 \end{bmatrix} = \begin{bmatrix} -1 + 1 + 4 \\ 2 + 1 + 6 \\ 0 + 1 + 0 \end{bmatrix} = \begin{bmatrix} 4 \\ 9 \\ 1 \end{bmatrix}.$$

Check: $A(4,9,1)^T = (-12+18+1,\ 0+0+1,\ 8+9-3)^T = (7,1,14)^T$. The answer is $(4,9,1)$.