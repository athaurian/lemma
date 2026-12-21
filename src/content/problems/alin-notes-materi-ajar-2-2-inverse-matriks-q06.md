---
id: "alin-notes-materi-ajar-2-2-inverse-matriks-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.2 Inverse Matriks"
paper_slug: "alin-notes-materi-ajar-2-2-inverse-matriks"
question_number: 6
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-2-2-inverse-matriks-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_2 Inverse Matriks.pdf (p. 17)"
rubric_files: []
has_diagram: false
audit_notes:
  - "PDF page 17 prints the inverse of [[5, 1], [1, 2]] with -1/5 at (2,1), but the correct entry is -1/9."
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

**1. Singular criterion.** The matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ has no inverse exactly when $ad - bc = 0$. In that case its two columns are linearly dependent, and the inverse formula would divide by zero.

**2. Inverses.** Using $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$:

   **a.** $\det = 5 \cdot 2 - 1 \cdot 1 = 9$, so

   $$A^{-1} = \frac{1}{9}\begin{pmatrix} 2 & -1 \\ -1 & 5 \end{pmatrix} = \begin{pmatrix} \frac{2}{9} & -\frac{1}{9} \\ -\frac{1}{9} & \frac{5}{9} \end{pmatrix}.$$

   The source prints $-\frac{1}{5}$ in position $(2,1)$, which is a typo for $-\frac{1}{9}$.

   **b.** $\det = 0 \cdot 2 - 1 \cdot 0 = 0$, so the matrix has no inverse.

   **c.** $\det = 0 \cdot 1 - 0 \cdot 4 = 0$, so the matrix has no inverse.

   **d.** $\det = 1 \cdot 1 - 0 \cdot 0 = 1$, so

   $$A^{-1} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$
