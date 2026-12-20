---
id: "alin-npc-lk-03-q15"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 15
question_label: "B1"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "short-answer"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 2-3)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK03_Kunci.pdf (p. 3)"
has_diagram: false
has_illegible: false
---

## Problem

1. Lengkapi kalimat-kalimat berikut ini dengan seksama:

a. Determinan matriks adalah fungsi yang memetakan ......................... ke ............................... dengan aturan pengawanan .......................................

b. Rumus dan penjelasan untuk menentukan determinan:

Diketahui $A$ merupakan matriks persegi berukuran $n \times n$

(1) $\det(A) =$ ................................................................................ [penjelasan]

(dengan metode Kofaktor)

Catatan: Tuliskan rumus umum determinan matriks $A$ dengan metode Ekspansi Kofaktor (baris ke-$i$ atau kolom ke-$j$), kemudian berikan penjelasan singkat.

(2) $\det(A) =$ ................................................................................ [penjelasan]

(dengan metode Kombinatorik)

Catatan: Tuliskan rumus umum determinan matriks $A$ dengan metode Kombinatorik, kemudian berikan penjelasan singkat.

(3) $\det(A) =$ ................................................................................ [penjelasan]

(dengan Operasi Baris Elementer)

Catatan: Jelaskan bagaimana setiap OBE berpengaruh terhadap determinan, lalu tuliskan rumus umum determinan $A$ setelah operasi-operasi tersebut dilakukan.

## Hint

The determinant can be described as a function, through cofactor expansion, through signed elementary products, or through the effect of row operations on the identity.

## Solution

a. Determinan matriks adalah fungsi yang memetakan **matriks persegi** ke **bilangan real** dengan aturan pengawanan $\det(A) = \sum_j a_{ij}C_{ij}$ (ekspansi kofaktor).

b.

(1) Cofactor expansion along row $i$ or column $j$:

$$\det(A) = \sum_{j=1}^{n} a_{ij}C_{ij} = \sum_{i=1}^{n} a_{ij}C_{ij}, \qquad C_{ij} = (-1)^{i+j}M_{ij}.$$

Here $M_{ij}$ is the minor: the determinant of the $(n-1) \times (n-1)$ matrix left after deleting row $i$ and column $j$.

(2) Combinatorial formula using permutations:

$$\det(A) = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma)\, a_{1\sigma(1)}a_{2\sigma(2)} \cdots a_{n\sigma(n)}.$$

The determinant is the sum of all signed elementary products of $A$. An elementary product takes exactly one entry from each row and each column, and its sign is the sign of the permutation $\sigma$.

(3) Row operations. Let $A'$ be obtained from $A$:

- by swapping two rows: $\det(A') = -\det(A)$
- by multiplying one row by a scalar $k$: $\det(A') = k\det(A)$
- by adding a multiple of one row to another: $\det(A') = \det(A)$

If $r$ swaps and $s$ scalings by $k_1, \dots, k_s$ transform $A$ into the identity, then

$$\det(A) = \frac{(-1)^r}{k_1k_2 \cdots k_s}.$$

## Rubric Notes

From the official answer key (LK03_Kunci.pdf, Genap 2022/2023, item 2), verbatim:

> a. Determinan matriks adalah fungsi yang domainnya matriks dan kodomainnya bilangan real.
>
> b. Rumus untuk menentukan determinan:
>
> (1) ... Determinan matriks A (dengan ekspansi kofaktor baris ke-i, atau ekspansi kofaktor kolom ke-j) adalah:
>
> $$\det(A) = \sum_{j=1}^{n} a_{ij}C_{ij} = \sum_{i=1}^{n} a_{ij}C_{ij}$$
>
> (2) ... Determinan matriks A adalah jumlahan semua hasil kali elementer bertanda dari A. Hasil kali elementer dari matriks $n \times n$ adalah hasil kali $n$ entri masing-masing dari kolom dan baris yang berbeda.
>
> (3) ... Jika $A'$ diperoleh dari $A$ dengan menukar baris ke-$i$ dan ke-$j$, maka $\det(A') = -1 \cdot \det(A)$.
>
> - Jika $A'$ diperoleh dari $A$ dengan mengalikan baris ke-$i$ dengan skalar $k$, maka $\det(A') = k \cdot \det(A)$.
> - Jika $A'$ diperoleh dari $A$ dengan menambahkan $k$ kali baris ke-$i$ ke baris ke-$j$, maka $\det(A') = \det(A)$.
>
> Akibatnya, jika $A$ dapat diubah ke matriks identitas (determinan 1) dengan melakukan:
>
> - $r$ kali tukar baris,
> - $s$ kali perkalian baris dengan skalar $k_1, k_2, \cdots, k_s$
> - $t$ kali penjumlahkan baris dengan kelipatan baris lain
>
> maka
>
> $$\det(A) = \frac{(-1)^r}{k_1k_2 \cdots k_s}$$

The answer key prints no point weights for the individual blanks (the 2022/2023 rubric gives 5 points for a and 15 for b).
