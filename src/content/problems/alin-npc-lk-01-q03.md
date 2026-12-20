---
id: "alin-npc-lk-01-q03"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 3
question_label: "3"
points: 8
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-01-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Terapkan Operasi Baris Elementer kedua matriks berikut.

$$A = \begin{pmatrix} 2 & -1 & 3 \\ 1 & 0 & 2 \\ -1 & 1 & 1 \end{pmatrix}$$

$$B = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ -1 & -2 & 4 \\ 3 & 1 & 0 \end{pmatrix}$$

a. Berikan **dua** contoh bentuk eselon baris yang berbeda dari $A$.
b. $\mathrm{EBT}(A) = \ldots$
c. $\mathrm{EBT}(B) = \ldots$
d. Jelaskan secara singkat perbedaan antara bentuk eselon baris dan bentuk eselon baris tereduksi!

## Hint

Reduce each matrix with elementary row operations. For part a, stop as soon as the matrix is in echelon form but not reduced, and reach that state in two different ways.

## Solution

a. Two different row echelon (not reduced) forms of $A$, each obtained with valid elementary row operations.

From $A$, swap $R_1 \leftrightarrow R_2$, then do $R_2 \leftarrow R_2 - 2R_1$ and $R_3 \leftarrow R_3 + R_1$:

$$\begin{pmatrix} 1 & 0 & 2 \\ 2 & -1 & 3 \\ -1 & 1 & 1 \end{pmatrix} \to \begin{pmatrix} 1 & 0 & 2 \\ 0 & -1 & -1 \\ 0 & 1 & 3 \end{pmatrix}$$

Next multiply $R_2$ by $-1$ and do $R_3 \leftarrow R_3 - R_2$:

$$\begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \\ 0 & 1 & 3 \end{pmatrix} \to \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{pmatrix}$$

Finally $R_3 \leftarrow \frac{1}{2}R_3$ gives the first example

$$E_1 = \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}.$$

It is in echelon form but not reduced, because the entries above the leading $1$ of the third row are $2$ and $1$.

Starting from $E_1$, the operation $R_1 \leftarrow R_1 + 2R_2$ gives the second example

$$E_2 = \begin{pmatrix} 1 & 2 & 4 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix},$$

which is again in echelon form but not reduced, and $E_1 \neq E_2$.

b. Continue Gauss-Jordan elimination from $E_1$: $R_1 \leftarrow R_1 - 2R_3$ and $R_2 \leftarrow R_2 - R_3$ give

$$\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix},$$

so $\mathrm{EBT}(A) = I_3$. Equivalently $\det(A) = 2 \neq 0$, so $A$ is invertible.

c. On $B$, do $R_2 \leftarrow R_2 - 2R_1$, $R_3 \leftarrow R_3 + R_1$ and $R_4 \leftarrow R_4 - 3R_1$:

$$\begin{pmatrix} 1 & 2 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 7 \\ 0 & -5 & -9 \end{pmatrix}$$

Swap $R_2 \leftrightarrow R_4$ to place the zero row at the bottom:

$$\begin{pmatrix} 1 & 2 & 3 \\ 0 & -5 & -9 \\ 0 & 0 & 7 \\ 0 & 0 & 0 \end{pmatrix}$$

Scale $R_2 \leftarrow -\frac{1}{5}R_2$ and $R_3 \leftarrow \frac{1}{7}R_3$:

$$\begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & \frac{9}{5} \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$$

Eliminate upward: $R_2 \leftarrow R_2 - \frac{9}{5}R_3$, $R_1 \leftarrow R_1 - 3R_3$, then $R_1 \leftarrow R_1 - 2R_2$:

$$\mathrm{EBT}(B) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}.$$

d. A matrix is in row echelon form (EB) when (1) the first nonzero entry of each row is $1$, a leading $1$, (2) each leading $1$ is to the right of the leading $1$ of the row above, and (3) zero rows are at the bottom. It is in reduced row echelon form (EBT) when additionally (4) every entry above and below a leading $1$ is zero, so each leading $1$ is the only nonzero entry of its column. The EBT of a matrix is unique, while a matrix can have more than one EB form, as part a shows.
