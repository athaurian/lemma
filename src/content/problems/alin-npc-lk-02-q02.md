---
id: "alin-npc-lk-02-q02"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 2
question_label: "B2"
points: 7
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-02-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Jawablah pertanyaan-pertanyaan di bawah ini.

a. (1 poin) Sebutkan minimal tiga karakteristik matriks yang tidak memiliki invers!
b. (1 poin) Apa yang disebut dengan matriks elementer?
c. (1 poin) Jelaskan prosedur umum dalam menentukan invers dengan menggunakan matriks elementer!
d. (2 poin) Diberikan matriks A sebagai berikut.
$$A = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 2 & 3 \end{bmatrix}$$
Selidiki apakah matriks A tersebut memiliki invers atau tidak. Jika memiliki invers, terapkan prosedur yang Anda telah jelaskan pada nomor (c) untuk menentukan invers matriks A!
e. (2 poin) Gunakan invers matriks A yang Anda telah dapatkan pada nomor (d) untuk menyelesaikan SPL berikut.
$$Ax = \begin{bmatrix} 3 \\ 2 \\ 2 \end{bmatrix}$$
Catatan: jika matriks A tidak memiliki invers, Anda dapat tulis "MATRIKS A TIDAK MEMILIKI INVERS" pada nomor ini

## Hint

A square matrix is invertible exactly when its determinant is nonzero and its reduced row echelon form is the identity. For (e), multiply the inverse you found by the right-hand side.

## Solution

a. At least three characteristics of a matrix without an inverse (any three suffice):
- $\det(A) = 0$ (for a square matrix).
- Its rows (or columns) are linearly dependent, so some row is a linear combination of the others.
- Its reduced row echelon form contains a row of zeros (its rank is less than its order).
- $Ax = 0$ has a nontrivial solution, equivalently $0$ is an eigenvalue.

b. An elementary matrix is a matrix obtained by applying exactly one elementary row operation to the identity matrix.

c. General procedure: form the augmented matrix $[A \mid I]$, apply elementary row operations until the left block becomes $I$. If that is possible, the right block is $A^{-1}$. If a row of zeros appears on the left, $A$ has no inverse.

d. Compute the determinant by cofactor expansion along the first row:
$$\det(A) = 2(3 - 2) - 1(3 - 1) + 1(2 - 1) = 2 - 2 + 1 = 1 \neq 0,$$
so $A$ is invertible. Applying the procedure to $[A \mid I]$:
$$\left[\begin{array}{ccc|ccc} 2 & 1 & 1 & 1 & 0 & 0 \\ 1 & 1 & 1 & 0 & 1 & 0 \\ 1 & 2 & 3 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & -1 & 0 \\ 0 & 1 & 0 & -2 & 5 & -1 \\ 0 & 0 & 1 & 1 & -3 & 1 \end{array}\right],$$
hence
$$A^{-1} = \begin{bmatrix} 1 & -1 & 0 \\ -2 & 5 & -1 \\ 1 & -3 & 1 \end{bmatrix}.$$
A quick check: $A A^{-1} = I_3$.

e. Since $A$ is invertible, $Ax = b$ has the unique solution $x = A^{-1}b$:
$$x = \begin{bmatrix} 1 & -1 & 0 \\ -2 & 5 & -1 \\ 1 & -3 & 1 \end{bmatrix}\begin{bmatrix} 3 \\ 2 \\ 2 \end{bmatrix} = \begin{bmatrix} 3 - 2 \\ -6 + 10 - 2 \\ 3 - 6 + 2 \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \\ -1 \end{bmatrix}.$$
