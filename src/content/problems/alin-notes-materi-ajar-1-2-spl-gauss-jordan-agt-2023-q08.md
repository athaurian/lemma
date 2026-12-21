---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 8
question_label: "Soal: mencari solusi dengan inverse"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 31)"
rubric_files: []
has_diagram: false
---

## Problem

Soal: mencari solusi dengan inverse

Berikan contoh spl dengan matriks koefisien berordo 3x3 yang mempunyai tepat satu solusi. Selesaikan dengan menggunakan inverse.

Catatan: Inverse matriks akan dibahas pada Bab 2

## Hint

The method works when $A$ is invertible: multiply $Ax = b$ on the left by $A^{-1}$ to isolate $x$. To build an example, pick any $3 \times 3$ matrix with nonzero determinant and any right-hand side.

## Solution

If $A$ is invertible, then

$$Ax = b \implies A^{-1}Ax = A^{-1}b \implies x = A^{-1}b.$$

One example. Take

$$
A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 2 & 1 \\ 0 & 1 & 2 \end{pmatrix},
\qquad
b = \begin{pmatrix} 4 \\ 8 \\ 8 \end{pmatrix}.
$$

Since $\det(A) = 4 \ne 0$, $A$ is invertible and the spl has exactly one solution. Its inverse is

$$
A^{-1} = \frac{1}{4}
\begin{pmatrix} 3 & -2 & 1 \\ -2 & 4 & -2 \\ 1 & -2 & 3 \end{pmatrix}.
$$

Therefore

$$
x = A^{-1}b = \frac{1}{4}
\begin{pmatrix} 3 & -2 & 1 \\ -2 & 4 & -2 \\ 1 & -2 & 3 \end{pmatrix}
\begin{pmatrix} 4 \\ 8 \\ 8 \end{pmatrix}
=
\frac{1}{4}
\begin{pmatrix} 4 \\ 8 \\ 12 \end{pmatrix}
=
\begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}.
$$

Check: $A(1, 2, 3)^T = (4, 8, 8)^T = b$. Any other $3 \times 3$ example with $\det(A) \ne 0$ is equally correct.
