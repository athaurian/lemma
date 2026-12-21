---
id: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Matriks Ortogonal, Proses Gram-Schmidt, Dekomposisi QR (Materi Ajar 6_3, Jan 2023)"
paper_slug: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1"
question_number: 8
question_label: "Contoh 15"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/22_Materi Ajar 6_3 RHKD Matriks Ortogonal Proses G-S Dekomposisi Jan2023 (1).pdf (p. 26)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Lecture slide example from the Ruang Hasil Kali Dalam (bagian 3) deck. No rubric or answer key exists."
---

## Problem

$$A_1 = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \qquad A_2 = \begin{bmatrix} \cos\alpha & \sin\alpha \\ \sin\alpha & -\cos\alpha \end{bmatrix},$$

$$A_3 = \begin{bmatrix} \frac{1}{2} & \frac{\sqrt{3}}{2} \\ \frac{\sqrt{3}}{2} & -\frac{1}{2} \end{bmatrix}, \qquad A_4 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 0 & 1 \\ 0 & \sqrt{2} & 0 \\ -1 & 0 & 1 \end{bmatrix}.$$

Untuk setiap matriks di atas:

- Tunjukkan bahwa $A^{-1} = A^T$
- Hitunglah determinannya
- Apakah himpunan baris-barisnya membentuk basis ortonormal?

## Hint

For a square matrix, $A^{-1} = A^T$ is the same as $A^T A = I$. Multiply each matrix by its transpose, then use $\det(A^T A) = \det(A)^2$ for the determinant.

## Solution

For a square matrix, $A^T A = I$ implies that $A$ is invertible with $A^{-1} = A^T$, and it says the columns are orthonormal. Since $A$ is square and invertible, $A^T A = I$ also gives $A A^T = I$, whose $(i,j)$ entry is the dot product of row $i$ with row $j$. Hence the rows are orthonormal as well.

**$A_1$.** $A_1^T = A_1$ and $A_1^2 = I_3$, so $A_1^{-1} = A_1 = A_1^T$. The determinant is $\det(A_1) = -1$. Its rows are $\mathbf{e}_2, \mathbf{e}_1, \mathbf{e}_3$, which are orthonormal, so they form an orthonormal basis of $R^3$.

**$A_2$.** The product is
$$A_2^T A_2 = \begin{bmatrix} \cos^2\alpha + \sin^2\alpha & \cos\alpha\sin\alpha - \sin\alpha\cos\alpha \\ \sin\alpha\cos\alpha - \cos\alpha\sin\alpha & \sin^2\alpha + \cos^2\alpha \end{bmatrix} = I_2,$$
so $A_2^{-1} = A_2^T$. The determinant is $\det(A_2) = -\cos^2\alpha - \sin^2\alpha = -1$. The two rows are unit vectors and orthogonal, so they form an orthonormal basis of $R^2$.

**$A_3$.** $A_3$ is symmetric and
$$A_3^2 = \begin{bmatrix} \frac{1}{4} + \frac{3}{4} & \frac{\sqrt{3}}{4} - \frac{\sqrt{3}}{4} \\ \frac{\sqrt{3}}{4} - \frac{\sqrt{3}}{4} & \frac{3}{4} + \frac{1}{4} \end{bmatrix} = I_2,$$
so $A_3^{-1} = A_3 = A_3^T$. The determinant is $\det(A_3) = -\frac{1}{4} - \frac{3}{4} = -1$. The rows are unit vectors and orthogonal, so they form an orthonormal basis of $R^2$.

**$A_4$.** Writing $A_4 = \frac{1}{\sqrt{2}}M$ with $M = \begin{bmatrix} 1 & 0 & 1 \\ 0 & \sqrt{2} & 0 \\ -1 & 0 & 1 \end{bmatrix}$, we have $M^T M = 2I_3$, so
$$A_4^T A_4 = \frac{1}{2} M^T M = I_3,$$
and $A_4^{-1} = A_4^T$. The determinant is $\det(A_4) = \left(\frac{1}{\sqrt{2}}\right)^3 \det(M) = \frac{1}{2\sqrt{2}} \cdot 2\sqrt{2} = 1$. Its rows are unit vectors and pairwise orthogonal, so they form an orthonormal basis of $R^3$.

In every case the determinant is $\pm 1$ and the rows form an orthonormal basis of the corresponding $R^n$.
