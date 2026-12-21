---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 15
question_label: "Contoh 6: diagonalisasi ortogonal"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 40)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 41)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 6: Diagonalisasi ortogonal

Karakteristik persamaan $A$ adalah:

$$\det(\lambda I - A) = \det\begin{bmatrix} \lambda-4 & -2 & -2 \\ -2 & \lambda-4 & -2 \\ -2 & -2 & \lambda-4 \end{bmatrix} = (\lambda-2)^2(\lambda-8) = 0.$$

Sehingga, nilai eigen dari $A$ adalah $\lambda_{1,2} = 2$ dan $\lambda_3 = 8$. Tentukan ruang eigen dari masing-masing nilai eigen, terapkan proses Gram-Schmidt dan normalisasi pada basis ruang eigen yang diperoleh, lalu bentuk matriks $P$ yang mendiagonalisasi $A$ secara ortogonal.

## Hint

Read $A$ off from $\lambda I - A$, since the printed matrix has $\lambda - 4$ on the diagonal and $-2$ off it. For $\lambda = 2$ the eigenspace is the plane $x + y + z = 0$, and Gram-Schmidt turns its basis into an orthonormal pair. For $\lambda = 8$ normalize a single vector.

## Solution

From $\lambda I - A = \begin{bmatrix} \lambda-4 & -2 & -2 \\ -2 & \lambda-4 & -2 \\ -2 & -2 & \lambda-4 \end{bmatrix}$ we read

$$A = \begin{bmatrix} 4 & 2 & 2 \\ 2 & 4 & 2 \\ 2 & 2 & 4 \end{bmatrix},$$

a symmetric matrix, as Theorem 7.7 requires for orthogonal diagonalization.

For $\lambda = 2$:

$$A - 2I = \begin{bmatrix} 2 & 2 & 2 \\ 2 & 2 & 2 \\ 2 & 2 & 2 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$

so the eigenspace is $x + y + z = 0$, with basis

$$\mathbf{u}_1 = \begin{bmatrix} -1 \\ 1 \\ 0 \end{bmatrix}, \qquad \mathbf{u}_2 = \begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix}.$$

Gram-Schmidt on $\{\mathbf{u}_1, \mathbf{u}_2\}$:

$$\mathbf{v}_1 = \frac{\mathbf{u}_1}{\|\mathbf{u}_1\|} = \begin{bmatrix} -1/\sqrt{2} \\ 1/\sqrt{2} \\ 0 \end{bmatrix},$$

$$\mathbf{u}_2 - (\mathbf{u}_2 \cdot \mathbf{v}_1)\mathbf{v}_1 = \begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix} - \frac{1}{\sqrt{2}}\begin{bmatrix} -1/\sqrt{2} \\ 1/\sqrt{2} \\ 0 \end{bmatrix} = \begin{bmatrix} -1/2 \\ -1/2 \\ 1 \end{bmatrix},$$

whose norm is $\sqrt{1/4 + 1/4 + 1} = \sqrt{6}/2$, so

$$\mathbf{v}_2 = \begin{bmatrix} -1/\sqrt{6} \\ -1/\sqrt{6} \\ 2/\sqrt{6} \end{bmatrix}.$$

For $\lambda = 8$:

$$A - 8I = \begin{bmatrix} -4 & 2 & 2 \\ 2 & -4 & 2 \\ 2 & 2 & -4 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 0 & -1 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \end{bmatrix},$$

so $x = y = z$ and, after normalizing $\mathbf{u}_3 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}$,

$$\mathbf{v}_3 = \begin{bmatrix} 1/\sqrt{3} \\ 1/\sqrt{3} \\ 1/\sqrt{3} \end{bmatrix}.$$

Using $\mathbf{v}_1$, $\mathbf{v}_2$, dan $\mathbf{v}_3$ as column vectors:

$$P = \begin{bmatrix} -1/\sqrt{2} & -1/\sqrt{6} & 1/\sqrt{3} \\ 1/\sqrt{2} & -1/\sqrt{6} & 1/\sqrt{3} \\ 0 & 2/\sqrt{6} & 1/\sqrt{3} \end{bmatrix}.$$

The columns are orthonormal, so $P^T P = I$ and $P^{-1} = P^T$, and

$$P^T A P = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 8 \end{bmatrix} = D.$$

This $P$ mendiagonalisasi $A$ secara ortogonal.
