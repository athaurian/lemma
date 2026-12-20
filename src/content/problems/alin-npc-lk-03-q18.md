---
id: "alin-npc-lk-03-q18"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 18
question_label: "B4"
points: null
language: "id"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK03_Kunci.pdf (p. 5-6)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2024／2025 Genap/Solusi LK3.pdf (p. 3)"
has_diagram: false
has_illegible: false
---

## Problem

4.

a. Jelaskan pengaruh Operasi Baris Elementer (OBE) terhadap nilai determinan. Berikan contoh pengaruhnya untuk masing-masing OBE.

b. Diberikan $A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 3 & 4 \\ 1 & 0 & 2 \end{bmatrix}$. Tentukan $\det(A)$ menggunakan OBE.

c. Apa syarat suatu SPL dapat diselesaikan dengan aturan Cramer?

d. Tentukan solusi SPL $Ax = b$, dengan $b = \begin{bmatrix} 3 \\ 7 \\ 4 \end{bmatrix}$

## Hint

Track the row operations carefully: swaps flip the sign, scalings multiply the determinant, and row additions leave it unchanged. For Cramer, the coefficient matrix must be square with nonzero determinant.

## Solution

a. Three effects on the determinant:

- Swapping two rows multiplies the determinant by $-1$. Example: $A = \begin{bmatrix} 3 & 1 \\ 1 & 5 \end{bmatrix}$ has $\det(A) = 14$, while $A' = \begin{bmatrix} 1 & 5 \\ 3 & 1 \end{bmatrix}$ has $\det(A') = -14$.
- Multiplying one row by a scalar $k$ multiplies the determinant by $k$. Example: from the same $A$, multiplying the first row by $3$ gives $A' = \begin{bmatrix} 9 & 3 \\ 1 & 5 \end{bmatrix}$ with $\det(A') = 42 = 3 \cdot 14$.
- Adding a multiple of one row to another row does not change the determinant. Example: $A' = \begin{bmatrix} 5 & 11 \\ 1 & 5 \end{bmatrix}$ (first row plus twice the second) has $\det(A') = 25 - 11 = 14$.

b. Start with $A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 3 & 4 \\ 1 & 0 & 2 \end{bmatrix}$.

$$\begin{bmatrix} 2 & 1 & 0 \\ 0 & 3 & 4 \\ 1 & 0 & 2 \end{bmatrix} \xrightarrow{R_1 \leftrightarrow R_3} \begin{bmatrix} 1 & 0 & 2 \\ 0 & 3 & 4 \\ 2 & 1 & 0 \end{bmatrix} \xrightarrow{R_3 \leftarrow R_3 - 2R_1} \begin{bmatrix} 1 & 0 & 2 \\ 0 & 3 & 4 \\ 0 & 1 & -4 \end{bmatrix}$$

$$\xrightarrow{R_3 \leftarrow R_3 - \frac{1}{3}R_2} \begin{bmatrix} 1 & 0 & 2 \\ 0 & 3 & 4 \\ 0 & 0 & -\frac{16}{3} \end{bmatrix}$$

The triangular matrix has determinant $1 \cdot 3 \cdot \left(-\frac{16}{3}\right) = -16$. It was reached with one row swap from $A$, so

$$\det(A) = -(-16) = 16.$$

c. Aturan Cramer requires $A$ to be square and $\det(A) \neq 0$. Then $Ax = b$ has the unique solution $x_i = \dfrac{\det(A_i)}{\det(A)}$, where $A_i$ is $A$ with column $i$ replaced by $b$.

d. Here $A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 3 & 4 \\ 1 & 0 & 2 \end{bmatrix}$ is $3 \times 3$ and $\det(A) = 16 \neq 0$, so Cramer's rule applies. Compute the three replaced determinants:

$$\det(A_1) = \begin{vmatrix} 3 & 1 & 0 \\ 7 & 3 & 4 \\ 4 & 0 & 2 \end{vmatrix} = 20, \quad \det(A_2) = \begin{vmatrix} 2 & 3 & 0 \\ 0 & 7 & 4 \\ 1 & 4 & 2 \end{vmatrix} = 8, \quad \det(A_3) = \begin{vmatrix} 2 & 1 & 3 \\ 0 & 3 & 7 \\ 1 & 0 & 4 \end{vmatrix} = 22.$$

Therefore

$$x = \frac{20}{16} = \frac{5}{4}, \qquad y = \frac{8}{16} = \frac{1}{2}, \qquad z = \frac{22}{16} = \frac{11}{8}.$$

Substitution confirms the answer: $2 \cdot \frac{5}{4} + \frac{1}{2} = 3$, $3 \cdot \frac{1}{2} + 4 \cdot \frac{11}{8} = 7$, and $\frac{5}{4} + 2 \cdot \frac{11}{8} = 4$.

## Rubric Notes

From the official answer key (LK03_Kunci.pdf, Genap 2022/2023, item 4, for part a), verbatim:

> - Jika A' diperoleh dari A dengan menukar baris ke-i dan ke-j, maka $\det(A') = -1 \cdot \det(A)$. Contoh:
>
> $A = \begin{bmatrix} 3 & 1 \\ 1 & 5 \end{bmatrix}$ dan $A' = \begin{bmatrix} 1 & 5 \\ 3 & 1 \end{bmatrix}$
>
> Kita memiliki $\det(A) = 3 \cdot 5 - 1 \cdot 1 = 14$ dan $\det(A') = 1 \cdot 1 - 5 \cdot 3 = -14$
>
> - Jika A' diperoleh dari A dengan mengalikan baris ke-i dengan skalar k, maka $\det(A') = k \cdot \det(A)$.
>
> $A = \begin{bmatrix} 3 & 1 \\ 1 & 5 \end{bmatrix}$ dan $A' = \begin{bmatrix} 9 & 3 \\ 1 & 5 \end{bmatrix}$
>
> Kita memiliki $\det(A) = 14$ dan $\det(A') = 9 \cdot 5 - 3 \cdot 1 = 42$
>
> - Jika A' diperoleh dari A dengan menambahkan k kali baris ke-i ke baris ke-j, maka $\det(A') = \det(A)$.
>
> $A = \begin{bmatrix} 3 & 1 \\ 1 & 5 \end{bmatrix}$ dan $A' = \begin{bmatrix} 5 & 11 \\ 1 & 5 \end{bmatrix}$
>
> Kita memiliki $\det(A) = 14$ dan $\det(A') = 5 \cdot 5 - 11 \cdot 1 = 14$

From the 2024/2025 answer key (Solusi LK3.pdf, item 3), verbatim, for part c:

> Aturan Cramer dapat digunakan untuk mencari solusi SPL jika matriks A persegi dan determinannya tidak nol.
