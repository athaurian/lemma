---
id: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Inverse Matriks (Materi Ajar 2_2, Jan 2023)"
paper_slug: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1"
question_number: 5
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/06_Materi Ajar 2-2_Inverse Matriks Januari 2023 (1).pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The deck prints the inverse of [[5, 1], [1, 2]] with -1/5 at (2,1), but the correct entry is -1/9."
---

## Problem

Latihan 2

1. Kapan matriks $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ TIDAK mempunyai inverse?

2. Tentukan inverse matriks berikut ini:

   a. $\begin{pmatrix} 5 & 1 \\ 1 & 2 \end{pmatrix}$

   b. $\begin{pmatrix} 0 & 1 \\ 0 & 2 \end{pmatrix}$

   c. $\begin{pmatrix} 0 & 0 \\ 4 & 1 \end{pmatrix}$

   d. $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$

## Hint

A $2 \times 2$ matrix is invertible exactly when its determinant $ad - bc$ is nonzero. Compute the determinant of each matrix before trying the inverse formula.

## Solution

**1. Singular criterion.** The matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ has no inverse exactly when $ad - bc = 0$. In that case its columns are linearly dependent, and the inverse formula would divide by zero.

**2. Inverses.** Using $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$:

   **a.** $\det = 5 \cdot 2 - 1 \cdot 1 = 9 \neq 0$, so

   $$A^{-1} = \frac{1}{9}\begin{pmatrix} 2 & -1 \\ -1 & 5 \end{pmatrix} = \begin{pmatrix} \frac{2}{9} & -\frac{1}{9} \\ -\frac{1}{9} & \frac{5}{9} \end{pmatrix}.$$

   The deck prints $-\frac{1}{5}$ in position $(2,1)$, which is a typo for $-\frac{1}{9}$.

   **b.** $\det = 0 \cdot 2 - 1 \cdot 0 = 0$, so the matrix has no inverse.

   **c.** $\det = 0 \cdot 1 - 0 \cdot 4 = 0$, so the matrix has no inverse.

   **d.** $\det = 1 \cdot 1 - 0 \cdot 0 = 1 \neq 0$, so

   $$A^{-1} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$
