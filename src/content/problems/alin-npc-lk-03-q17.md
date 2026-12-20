---
id: "alin-npc-lk-03-q17"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 17
question_label: "B3"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK03_Kunci.pdf (p. 6-7)"
has_diagram: false
has_illegible: false
---

## Problem

3. Diketahui bahwa $A$ dan $B$ merupakan matriks yang berordo $n \times n$ dan $\det(A) = k$. Jawablah pertanyaan-pertanyaan berikut dan tambahkan penjelasan dari jawaban Anda secara singkat.

a. $\det(A^T) =$ .....................................

b. $\det(A^{-1}) =$ ................................................

c. $\det(A\,\operatorname{adj}(A)) =$ .................................................

d. Jika $r$ adalah bilangan riil, maka $\det(rA) =$ ......................................

e. $\det(A^5) =$ ........................................

f. Apakah $\det(A + B) = \det(A) + \det(B)$? Jelaskan.

g. Mengapa $A$ dan $A^T$ memiliki determinan yang sama?

h. Jika $B$ diperoleh dari $A$ dengan satu kali operasi tukar baris, mengapa $\det(A) = -\det(B)$?

## Hint

Use multiplicativity, $\det(XY) = \det(X)\det(Y)$, plus the special values $\det(A^T) = \det(A)$ and $\det(I) = 1$.

## Solution

a. $\det(A^T) = k$. Transposition does not change the determinant.

b. $\det(A^{-1}) = \dfrac{1}{k}$, provided $k \neq 0$. From $AA^{-1} = I$ we get $\det(A)\det(A^{-1}) = 1$.

c. $\det(A\,\operatorname{adj}(A)) = k^n$. The adjugate identity $A\,\operatorname{adj}(A) = \det(A)\,I_n$ gives $\det(A\,\operatorname{adj}(A)) = \det(kI_n) = k^n$.

d. $\det(rA) = r^nk$. Multiplying $A$ by the scalar $r$ multiplies each of the $n$ rows by $r$, and each row scaling multiplies the determinant by $r$.

e. $\det(A^5) = k^5$. By multiplicativity, $\det(A^5) = (\det A)^5$.

f. No. For example with $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ we have $\det(A) = \det(B) = 0$, but $A + B = I_2$ has determinant $1 \neq 0 + 0$. The determinant is not additive.

g. Both the cofactor expansion along a row of $A$ and along the corresponding column of $A^T$ use the same products $a_{ij}C_{ij}$, so the totals agree. Combinatorially, each elementary product of $A$ corresponds to one of $A^T$ under $\sigma \leftrightarrow \sigma^{-1}$, and a permutation and its inverse have the same sign.

h. A row swap is left multiplication by the elementary matrix $E$ that swaps two rows of $I$, and $\det(E) = -1$ (expanding $E$ gives exactly one nonzero term, of sign $-1$). Hence $\det(B) = \det(EA) = \det(E)\det(A) = -\det(A)$, which is the same as $\det(A) = -\det(B)$.

## Rubric Notes

From the official answer key (LK03_Kunci.pdf, Genap 2022/2023, item 5), verbatim, for the parts that overlap with this problem:

> c. $\det(A^T) = \det(A)$
>
> d. $\det(A^{-1}) = 1/\det(A)$
>
> e. Dari jawaban c, apa kesimpulanmu?
>
> Matriks dan transpose-nya punya nilai determinan yang sama.

For part f the same rubric gives a counterexample:

> $\det(A + B) \neq \det(B) + \det(A)$, contoh penangkal:
>
> $A = \begin{bmatrix} 1 & 2 \\ 2 & 5 \end{bmatrix}$, $B = \begin{bmatrix} 3 & 1 \\ 1 & 3 \end{bmatrix}$, $A + B = \begin{bmatrix} 4 & 3 \\ 3 & 8 \end{bmatrix}$,
>
> Kita punya $\det(A) = 1$ dan $\det(B) = 8$, tetapi $\det(A + B) = 23$.
