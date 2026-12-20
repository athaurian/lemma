---
id: "alin-npc-lk-03-q02"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 2
question_label: "B2"
points: 10
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-03-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK3/LK3_RVURHKD_Rev02_April2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan $A = \begin{bmatrix} 5 & 2 & 0 & 10 \\ 0 & 1 & 0 & 5 \\ 5 & 1 & 1 & 11 \end{bmatrix}$. Tentukan:

a. (2 poin) Basis $\operatorname{Row}(A)$

b. (2 poin) Basis $\operatorname{Coll}(A)$

c. (2 poin) $\operatorname{Null}(A)$

d. (1 poin) $\operatorname{Rank}(A)$

e. (1 poin) $\operatorname{Nulitas}(A)$

f. (2 poin) Diberikan sembarang vektor $b = \begin{pmatrix} b_1 \\ b_2 \\ b_3 \end{pmatrix} \in \mathbb{R}^3$. Berdasarkan nilai $\operatorname{Rank}(A)$ yang telah Anda temukan, apakah SPL $Ax = b$ dijamin selalu konsisten? Jelaskan alasan Anda!

## Hint

Reduce $A$ to row echelon form. Pivots give the rank, the pivot columns give a column-space basis, and the free variables give the null space.

## Solution

Row reduction:

$$\begin{bmatrix} 5 & 2 & 0 & 10 \\ 0 & 1 & 0 & 5 \\ 5 & 1 & 1 & 11 \end{bmatrix} \xrightarrow{R_3 \leftarrow R_3 - R_1} \begin{bmatrix} 5 & 2 & 0 & 10 \\ 0 & 1 & 0 & 5 \\ 0 & -1 & 1 & 1 \end{bmatrix} \xrightarrow{R_3 \leftarrow R_3 + R_2} \begin{bmatrix} 5 & 2 & 0 & 10 \\ 0 & 1 & 0 & 5 \\ 0 & 0 & 1 & 6 \end{bmatrix}$$

$$\xrightarrow{R_1 \leftarrow R_1 - 2R_2} \begin{bmatrix} 5 & 0 & 0 & 0 \\ 0 & 1 & 0 & 5 \\ 0 & 0 & 1 & 6 \end{bmatrix} \xrightarrow{R_1 \leftarrow \frac{1}{5}R_1} \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 5 \\ 0 & 0 & 1 & 6 \end{bmatrix}$$

a. The nonzero rows of the reduced form are a basis of $\operatorname{Row}(A)$:

$$\{(1,0,0,0),\ (0,1,0,5),\ (0,0,1,6)\}$$

The nonzero rows before normalizing, $\{(5,2,0,10), (0,1,0,5), (0,0,1,6)\}$, are an equally valid basis.

b. The pivot columns are columns 1, 2, and 3. The corresponding columns of the original matrix form a basis of $\operatorname{Coll}(A)$:

$$\left\{\begin{pmatrix} 5 \\ 0 \\ 5 \end{pmatrix}, \begin{pmatrix} 2 \\ 1 \\ 1 \end{pmatrix}, \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}\right\}$$

c. From the reduced form, $x_1 = 0$, $x_2 + 5x_4 = 0$ and $x_3 + 6x_4 = 0$ with $x_4$ free. Taking $x_4 = t$:

$$\operatorname{Null}(A) = \left\{ t \begin{pmatrix} 0 \\ -5 \\ -6 \\ 1 \end{pmatrix} : t \in \mathbb{R} \right\} = \operatorname{span}\left\{\begin{pmatrix} 0 \\ -5 \\ -6 \\ 1 \end{pmatrix}\right\}$$

d. Three pivots give $\operatorname{Rank}(A) = 3$.

e. $A$ has four columns, so $\operatorname{Nulitas}(A) = 4 - 3 = 1$.

f. Yes, $Ax = b$ is always consistent. Because $\operatorname{Rank}(A) = 3$ equals the number of rows, the column space has dimension 3 inside $\mathbb{R}^3$, which means $\operatorname{Coll}(A) = \mathbb{R}^3$. Every $b \in \mathbb{R}^3$ lies in the column space, and that is exactly the condition for $Ax = b$ to have a solution. The matrix has full row rank. One free variable remains, so the solution is never unique.
