---
id: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Matriks Ortogonal, Proses Gram-Schmidt, Dekomposisi QR (Materi Ajar 6_3, Jan 2023)"
paper_slug: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1"
question_number: 7
question_label: "Contoh 14"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/22_Materi Ajar 6_3 RHKD Matriks Ortogonal Proses G-S Dekomposisi Jan2023 (1).pdf (p. 19-20)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Lecture slide example from the Ruang Hasil Kali Dalam (bagian 3) deck. No rubric or answer key exists."
  - "The slide states QQ^T = I. With Q of size 4x3 only Q^T Q = I3 holds. QQ^T is the 4x4 orthogonal projection onto Col(A), not the identity."
---

## Problem

$$A = \begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$$

Proses G-S & normalisasi menghasilkan

$$\mathbf{v}_1 = \begin{bmatrix} 1/2 \\ 1/2 \\ 1/2 \\ 1/2 \end{bmatrix}, \qquad \mathbf{v}_2 = \begin{bmatrix} -3/\sqrt{12} \\ 1/\sqrt{12} \\ 1/\sqrt{12} \\ 1/\sqrt{12} \end{bmatrix}, \qquad \mathbf{v}_3 = \begin{bmatrix} 0 \\ -2/\sqrt{6} \\ 1/\sqrt{6} \\ 1/\sqrt{6} \end{bmatrix},$$

$$Q = \begin{bmatrix} 1/2 & -3/\sqrt{12} & 0 \\ 1/2 & 1/\sqrt{12} & -2/\sqrt{6} \\ 1/2 & 1/\sqrt{12} & 1/\sqrt{6} \\ 1/2 & 1/\sqrt{12} & 1/\sqrt{6} \end{bmatrix}.$$

Tentukan matriks $R$ (hasil kali dalamnya adalah hasil kali titik).

Hitung $QQ^T$ dan $Q^TQ$.

## Hint

The columns of $Q$ are orthonormal, so $Q^T Q = I_3$. Multiply $A = QR$ on the left by $Q^T$ to isolate $R$. Then multiply the two possible products of $Q$ and $Q^T$ and compare their sizes.

## Solution

The columns of $Q$ are orthonormal, so

$$Q^T Q = I_3.$$

Since $A = QR$,

$$R = I_3 R = Q^T Q R = Q^T (QR) = Q^T A.$$

The entry in row $i$, column $j$ of $R$ is the dot product of the $i$-th column of $Q$ with the $j$-th column of $A$, where the columns of $A$ are $(1,1,1,1)$, $(0,1,1,1)$ and $(0,0,1,1)$:

$$R = Q^T A = \begin{bmatrix} 2 & \frac{3}{2} & 1 \\ 0 & \frac{3}{\sqrt{12}} & \frac{2}{\sqrt{12}} \\ 0 & 0 & \frac{2}{\sqrt{6}} \end{bmatrix}.$$

For example, $R_{11} = \frac{1}{2}(1+1+1+1) = 2$ and $R_{12} = \frac{1}{2}(0+1+1+1) = \frac{3}{2}$. Since $R$ is upper triangular with nonzero diagonal entries it is invertible, and $QR = A$ recovers the original matrix.

The product $Q^T Q$ is $3 \times 3$ and equals $I_3$. The product $QQ^T$ is $4 \times 4$ with rank $3$, so it cannot be $I_4$:

$$QQ^T = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & \frac{1}{2} & \frac{1}{2} \\ 0 & 0 & \frac{1}{2} & \frac{1}{2} \end{bmatrix}.$$

It is the orthogonal projection onto $\operatorname{Col}(A) = \{(x_1,x_2,x_3,x_4) : x_3 = x_4\}$. It satisfies $(QQ^T)^2 = QQ^T$ and has trace $3$, while $I_4$ has trace $4$.
