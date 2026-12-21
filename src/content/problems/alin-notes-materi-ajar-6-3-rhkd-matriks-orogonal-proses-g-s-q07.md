---
id: "alin-notes-materi-ajar-6-3-rhkd-matriks-orogonal-proses-g-s-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.3 RHKD Matriks Ortogonal, Proses G-S"
paper_slug: "alin-notes-materi-ajar-6-3-rhkd-matriks-orogonal-proses-g-s"
question_number: 7
question_label: "Contoh 14"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-3-rhkd-matriks-orogonal-proses-g-s-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_3 RHKD Matriks Orogonal, Proses G-S.pdf (p. 21-22)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slide 22 states QQ^T = I. With Q of size 4x3 only Q^T Q = I3 holds; QQ^T is the 4x4 orthogonal projection onto Col(A), not the identity."
---

## Problem

$$A = \begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$$

Proses G-S dan normalisasi menghasilkan

$$\mathbf{v}_1 = \begin{bmatrix} 1/2 \\ 1/2 \\ 1/2 \\ 1/2 \end{bmatrix}, \qquad \mathbf{v}_2 = \begin{bmatrix} -3/\sqrt{12} \\ 1/\sqrt{12} \\ 1/\sqrt{12} \\ 1/\sqrt{12} \end{bmatrix}, \qquad \mathbf{v}_3 = \begin{bmatrix} 0 \\ -2/\sqrt{6} \\ 1/\sqrt{6} \\ 1/\sqrt{6} \end{bmatrix},$$

$$Q = \begin{bmatrix} 1/2 & -3/\sqrt{12} & 0 \\ 1/2 & 1/\sqrt{12} & -2/\sqrt{6} \\ 1/2 & 1/\sqrt{12} & 1/\sqrt{6} \\ 1/2 & 1/\sqrt{12} & 1/\sqrt{6} \end{bmatrix}.$$

Tentukan matriks $R$ (hasil kali dalamnya adalah hasil kali titik).

## Hint

The columns of $Q$ are orthonormal, so $Q^T Q = I$. Multiply $A = QR$ on the left by $Q^T$ to isolate $R$.

## Solution

The columns of $Q$ are orthonormal, so

$$Q^T Q = I_3.$$

Since $A = QR$,

$$R = I_3 R = Q^T Q R = Q^T (QR) = Q^T A.$$

The entry in row $i$, column $j$ of $R$ is the dot product of the $i$-th column of $Q$ with the $j$-th column of $A$, where the columns of $A$ are $(1,1,1,1)$, $(0,1,1,1)$ and $(0,0,1,1)$:

$$R = Q^T A = \begin{bmatrix} 2 & \frac{3}{2} & 1 \\ 0 & \frac{3}{\sqrt{12}} & \frac{2}{\sqrt{12}} \\ 0 & 0 & \frac{2}{\sqrt{6}} \end{bmatrix}.$$

For example, $R_{11} = \frac{1}{2}(1+1+1+1) = 2$ and $R_{12} = \frac{1}{2}(0+1+1+1) = \frac{3}{2}$. Since $R$ is upper triangular with nonzero diagonal entries it is invertible, and $QR = A$ recovers the original matrix.

$Q Q^T \neq I_4$: $Q$ is $4 \times 3$, so $Q Q^T$ is the rank-3 orthogonal projection onto the column space of $A$.
