---
id: "alin-npc-lk-02-q03"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 3
question_label: "B3"
points: 14
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-02-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (pp. 2-3)"
rubric_files: []
has_diagram: false
---

## Problem

Jawablah pertanyaan-pertanyaan di bawah ini.

a. (1 poin) Jelaskan definisi umum dari determinan sebagai fungsi!
b. (3 poin) Diketahui A merupakan matriks persegi berukuran $n \times n$. Tuliskan rumus umum determinan matriks dan penjelasan singkat untuk metode berikut:
(1) Metode Kofaktor
(2) Metode Kombinatorik
(3) Operasi Baris Elementer
c. (2 poin) Hitung determinan dari matriks berikut dengan metode kombinatorik!
$$A = \begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 2 & 1 & 0 \end{bmatrix}$$
d. (3 poin) Jelaskan pengaruh operasi baris elementer terhadap nilai determinan! Lengkapi penjelasan Anda dengan memberikan contoh untuk setiap aturan operasi.
e. (2 poin) Anda telah mengetahui bahwa aturan cramer dapat digunakan untuk mencari solusi SPL. Jelaskan syarat suatu SPL dapat diselesaikan dengan aturan cramer serta dalam kasus seperti apa metode dengan aturan cramer cocok digunakan!
f. (3 poin) Selesaikan SPL berikut dengan aturan cramer!
$$\begin{bmatrix} 1 & -4 & 1 \\ 4 & -1 & 2 \\ 2 & 2 & -3 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 6 \\ -1 \\ 20 \end{bmatrix}$$

## Hint

For the combinatorial method, list all $3! = 6$ permutations of the column indices, take the product along each one, and weight it by the sign of the permutation. For Cramer, compute one determinant per unknown.

## Solution

a. The determinant is a function $\det: M_{n \times n} \to \mathbb{R}$ that assigns a real number to every square matrix. It is the unique function that is multilinear in the rows, alternating (zero when two rows are equal, so it changes sign when rows are swapped), and normalized by $\det(I) = 1$.

b. General formula:
$$\det(A) = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) \prod_{i=1}^{n} a_{i,\sigma(i)}.$$
(1) Cofactor method: for any fixed row $i$, $\det(A) = \sum_{j=1}^{n} (-1)^{i+j} a_{ij} M_{ij}$, where $M_{ij}$ is the determinant of the $(n-1) \times (n-1)$ matrix left after deleting row $i$ and column $j$.
(2) Combinatorial method: the formula above, a sum over all $n!$ permutations, where $\operatorname{sgn}(\sigma) = (-1)^{\text{number of inversions of } \sigma}$.
(3) Elementary row operation method: reduce $A$ to triangular form while tracking the effect of each operation, then take the product of the diagonal entries of the resulting triangular matrix, corrected by the recorded factors.

c. The six permutations of $(1,2,3)$ contribute:

| $\sigma$ | product | sign | term |
| --- | --- | --- | --- |
| $(1,2,3)$ | $a_{11}a_{22}a_{33} = 1 \cdot 1 \cdot 0$ | $+$ | $0$ |
| $(1,3,2)$ | $a_{11}a_{23}a_{32} = 1 \cdot 4 \cdot 1$ | $-$ | $-4$ |
| $(2,1,3)$ | $a_{12}a_{21}a_{33} = 2 \cdot 0 \cdot 0$ | $-$ | $0$ |
| $(2,3,1)$ | $a_{12}a_{23}a_{31} = 2 \cdot 4 \cdot 2$ | $+$ | $16$ |
| $(3,1,2)$ | $a_{13}a_{21}a_{32} = 3 \cdot 0 \cdot 1$ | $+$ | $0$ |
| $(3,2,1)$ | $a_{13}a_{22}a_{31} = 3 \cdot 1 \cdot 2$ | $-$ | $-6$ |

Summing, $\det(A) = 0 - 4 + 0 + 16 + 0 - 6 = 6$.

d. The three elementary row operations act on the determinant as follows.
- Swapping two rows multiplies the determinant by $-1$. Example: $\det \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} = -2$, while $\det \begin{bmatrix} 3 & 4 \\ 1 & 2 \end{bmatrix} = 2$.
- Multiplying one row by $k$ multiplies the determinant by $k$. Example: $\det \begin{bmatrix} 2 & 4 \\ 3 & 4 \end{bmatrix} = 8 - 12 = -4 = 2 \cdot (-2)$.
- Adding a multiple of one row to another leaves the determinant unchanged. Example: $\det \begin{bmatrix} 1 & 2 \\ 4 & 6 \end{bmatrix} = 6 - 8 = -2$, the same as $\det \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$.

e. Cramer's rule applies to a square system $Ax = b$ with $A$ of order $n$ and $\det(A) \neq 0$. It then gives the unique solution $x_i = \det(A_i)/\det(A)$, where $A_i$ is $A$ with column $i$ replaced by $b$. It is convenient for small systems, for systems with a symbolic parameter, and when only one component of the solution is wanted. It is not suitable when $\det(A) = 0$ (no solution or infinitely many) nor for large systems, since computing $n+1$ determinants is far more expensive than one elimination.

f. Let
$$A = \begin{bmatrix} 1 & -4 & 1 \\ 4 & -1 & 2 \\ 2 & 2 & -3 \end{bmatrix}, \qquad b = \begin{bmatrix} 6 \\ -1 \\ 20 \end{bmatrix}.$$
Expanding along the first row,
$$\det(A) = 1(3 - 4) + 4(-12 - 4) + 1(8 + 2) = -1 - 64 + 10 = -55 \neq 0.$$
Replacing the columns in turn:
$$\det(A_1) = \det \begin{bmatrix} 6 & -4 & 1 \\ -1 & -1 & 2 \\ 20 & 2 & -3 \end{bmatrix} = -136,$$
$$\det(A_2) = \det \begin{bmatrix} 1 & 6 & 1 \\ 4 & -1 & 2 \\ 2 & 20 & -3 \end{bmatrix} = 141,$$
$$\det(A_3) = \det \begin{bmatrix} 1 & -4 & 6 \\ 4 & -1 & -1 \\ 2 & 2 & 20 \end{bmatrix} = 370.$$
Hence
$$x = \frac{-136}{-55} = \frac{136}{55}, \qquad y = \frac{141}{-55} = -\frac{141}{55}, \qquad z = \frac{370}{-55} = -\frac{74}{11}.$$
