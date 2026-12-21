---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 10
question_label: "Contoh: mencari solusi dengan inverse"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (pp. 28-29)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Open-ended prompt: the slide asks students to supply their own example, so the answer below is one valid worked example."
---

## Problem

Mencari solusi dengan inverse.

Berikan contoh spl yang mempunyai matriks koefisien yang mempunyai invers: $A\mathbf{x} = \mathbf{b}$.
- Carilah invers dari matriks $A$ dengan menggunakan kalkulator.
- Tentukan solusi spl, yaitu $\mathbf{x} = A^{-1}\mathbf{b}$.

## Hint

Choose a square coefficient matrix with nonzero determinant, then compute its inverse from the adjugate and the determinant. Multiply the inverse by $\mathbf{b}$ to get $\mathbf{x}$.

## Solution

Take
$$A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 5 \\ 3 \end{bmatrix}.$$
Since $\det(A) = 2 \cdot 1 - 1 \cdot 1 = 1 \neq 0$, the matrix $A$ is invertible. Its inverse is
$$A^{-1} = \frac{1}{\det(A)} \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}.$$
Then
$$\mathbf{x} = A^{-1}\mathbf{b} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix} \begin{bmatrix} 5 \\ 3 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}.$$
Indeed $A\mathbf{x} = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix} \begin{bmatrix} 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 5 \\ 3 \end{bmatrix} = \mathbf{b}$.
