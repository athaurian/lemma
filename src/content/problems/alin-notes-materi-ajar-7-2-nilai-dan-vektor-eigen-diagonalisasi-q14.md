---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 14
question_label: "Latihan: hitung determinan"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 36)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh: matriks-matriks ortogonal

Latihan: Hitunglah determinannya

1. $\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

2. $\begin{bmatrix} \cos\alpha & \sin\alpha \\ \sin\alpha & -\cos\alpha \end{bmatrix}$

3. $\begin{bmatrix} \frac{1}{2} & \frac{\sqrt{3}}{2} \\ \frac{\sqrt{3}}{2} & -\frac{1}{2} \end{bmatrix}$

4. $\frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 0 & 1 \\ 0 & \sqrt{2} & 0 \\ -1 & 0 & 1 \end{bmatrix}$

## Hint

All four matrices are orthogonal, so every determinant is $1$ or $-1$. Compute each one directly, and for the last remember that a scalar factor $\frac{1}{\sqrt{2}}$ multiplies the determinant to the power of the matrix size.

## Solution

1. The first two rows are swapped relative to the identity, so

$$\det\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix} = -1.$$

2. Expanding

$$\det\begin{bmatrix} \cos\alpha & \sin\alpha \\ \sin\alpha & -\cos\alpha \end{bmatrix} = -\cos^2\alpha - \sin^2\alpha = -(\cos^2\alpha + \sin^2\alpha) = -1.$$

3. Expanding

$$\det\begin{bmatrix} \frac{1}{2} & \frac{\sqrt{3}}{2} \\ \frac{\sqrt{3}}{2} & -\frac{1}{2} \end{bmatrix} = -\frac{1}{4} - \frac{3}{4} = -1.$$

4. For a $3 \times 3$ matrix, a scalar factor is raised to the third power:

$$\det\left(\frac{1}{\sqrt{2}}M\right) = \left(\frac{1}{\sqrt{2}}\right)^3 \det M = \frac{1}{2\sqrt{2}}\det M.$$

Expanding along the second row of $M$,

$$\det M = \det\begin{bmatrix} 1 & 0 & 1 \\ 0 & \sqrt{2} & 0 \\ -1 & 0 & 1 \end{bmatrix} = \sqrt{2}\det\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix} = \sqrt{2}(1 + 1) = 2\sqrt{2},$$

so

$$\det\left(\frac{1}{\sqrt{2}}M\right) = \frac{2\sqrt{2}}{2\sqrt{2}} = 1.$$

As expected for orthogonal matrices, the values are $-1, -1, -1, 1$.
