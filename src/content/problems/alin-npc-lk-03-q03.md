---
id: "alin-npc-lk-03-q03"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 3
question_label: "B3"
points: 18
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/LK/LK3/LK3_RVURHKD_Rev02_April2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Didefinisikan sebuah ruang vektor $M^{2 \times 2}$. Misalkan, $A = \begin{pmatrix} a_1 & a_2 \\ a_3 & a_4 \end{pmatrix}$ dan $B = \begin{pmatrix} b_1 & b_2 \\ b_3 & b_4 \end{pmatrix}$ adalah sembarang matriks di dalam ruang vektor tersebut dan di ruang vektor tersebut didefinisikan sebuah fungsi kali dalam sebagai berikut:

$$\langle A, B \rangle = 2a_1b_1 + a_2b_2 + 3a_3b_3 + a_4b_4$$

a. (7 poin) Buktikan bahwa ruang vektor di atas merupakan ruang hasil kali dalam!

b. (3 poin) Pada ruang vektor di atas, hitunglah panjang matriks $A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$.

c. (3 poin) Pada ruang vektor di atas, apakah matriks $A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ ortogonal dengan matriks $B = \begin{pmatrix} 2 & 1 \\ 0 & 0 \end{pmatrix}$? Tunjukkan perhitungan Anda!

d. (5 poin) Diberikan $H = \left\{ \begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix} \mid a, b \in \mathbb{R} \right\}$. Tentukan $H^{\perp}$. Jelaskan jawaban Anda!

## Hint

An inner product is positive definite, symmetric, and linear in each argument. For $H^{\perp}$, write a general matrix and demand that its inner product with every diagonal matrix be zero.

## Solution

a. Let $A, B, C \in M^{2 \times 2}$ and let $k \in \mathbb{R}$.

Positivity: $\langle A, A \rangle = 2a_1^2 + a_2^2 + 3a_3^2 + a_4^2 \ge 0$, because every coefficient is positive and every square is nonnegative.

Definiteness: the sum above is zero only when $a_1 = a_2 = a_3 = a_4 = 0$, that is, only when $A$ is the zero matrix.

Symmetry: $\langle A, B \rangle = 2a_1b_1 + a_2b_2 + 3a_3b_3 + a_4b_4 = 2b_1a_1 + b_2a_2 + 3b_3a_3 + b_4a_4 = \langle B, A \rangle$.

Linearity: $\langle A + B, C \rangle = 2(a_1 + b_1)c_1 + (a_2 + b_2)c_2 + 3(a_3 + b_3)c_3 + (a_4 + b_4)c_4 = \langle A, C \rangle + \langle B, C \rangle$, and $\langle kA, B \rangle = 2(ka_1)b_1 + (ka_2)b_2 + 3(ka_3)b_3 + (ka_4)b_4 = k\langle A, B \rangle$.

All four axioms are satisfied, so the function is an inner product on $M^{2 \times 2}$.

b. For $A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ we have $a_1 = a_2 = a_3 = 0$ and $a_4 = 1$, so

$$\langle A, A \rangle = 2 \cdot 0 + 0 + 3 \cdot 0 + 1 \cdot 1 = 1, \qquad \|A\| = \sqrt{\langle A, A \rangle} = 1.$$

c. With $A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ and $B = \begin{pmatrix} 2 & 1 \\ 0 & 0 \end{pmatrix}$:

$$\langle A, B \rangle = 2(0)(2) + (0)(1) + 3(0)(0) + (1)(0) = 0.$$

The inner product is zero and neither matrix is the zero matrix, so yes, $A$ and $B$ are orthogonal.

d. Let $C = \begin{pmatrix} c_1 & c_2 \\ c_3 & c_4 \end{pmatrix}$. For every $\begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix} \in H$,

$$\left\langle \begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix}, C \right\rangle = 2ac_1 + bc_4.$$

This must be zero for all $a, b \in \mathbb{R}$. Taking $a = 1, b = 0$ gives $c_1 = 0$, and taking $a = 0, b = 1$ gives $c_4 = 0$. The entries $c_2$ and $c_3$ are unconstrained. Therefore

$$H^{\perp} = \left\{ \begin{pmatrix} 0 & c_2 \\ c_3 & 0 \end{pmatrix} : c_2, c_3 \in \mathbb{R} \right\} = \operatorname{span}\left\{ \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix} \right\}.$$

