---
id: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Operasi Matriks (Materi Ajar 2_1, Jan 2023)"
paper_slug: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3"
question_number: 12
question_label: "Post-test"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/05_Materi Ajar 2-1_Operasi Matriks Januari 2023 (3).pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Post-test

Untuk mendorong Anda mencari informasi yang berguna dan mengaitkan dengan materi ajar, definisikan konsep berikut dan berikan contoh

1. Matriks nol
2. Matriks persegi
3. Matriks identitas
4. Matriks diagonal
5. Matriks segitiga atas
6. Matriks segitiga bawah
7. Matriks segitiga
8. Matriks simetri
9. Matriks koefisien suatu spl

## Hint

For each concept, start from the shape (square or not) and then from which entries are allowed to be nonzero. A single small example of the right shape is enough.

## Solution

1. Matriks nol: every entry is $0$, for example $\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$. It is the additive identity, $A + O = A$.

2. Matriks persegi: a matrix with as many rows as columns, for example $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$.

3. Matriks identitas: a square matrix with $1$ on the main diagonal and $0$ everywhere else, written $I_n$, for example $I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$. It satisfies $I_n A = A I_n = A$ whenever the orders fit.

4. Matriks diagonal: a square matrix whose only possibly nonzero entries are on the main diagonal, for example $\begin{pmatrix} 3 & 0 \\ 0 & -1 \end{pmatrix}$.

5. Matriks segitiga atas: a square matrix with zeros below the main diagonal, for example $\begin{pmatrix} 1 & 4 & 7 \\ 0 & 5 & 8 \\ 0 & 0 & 9 \end{pmatrix}$.

6. Matriks segitiga bawah: a square matrix with zeros above the main diagonal, for example $\begin{pmatrix} 1 & 0 & 0 \\ 2 & 5 & 0 \\ 3 & 6 & 9 \end{pmatrix}$.

7. Matriks segitiga: a matrix that is upper triangular or lower triangular. A diagonal matrix is both, and so is the zero matrix.

8. Matriks simetri: a square matrix with $A = A^T$, for example $\begin{pmatrix} 4 & 2 \\ 2 & 3 \end{pmatrix}$.

9. Matriks koefisien suatu spl: the matrix whose entries are the coefficients of the unknowns when the system is written as $Ax = b$. For $2x + 3y = 5$ and $x - y = 2$ it is $\begin{pmatrix} 2 & 3 \\ 1 & -1 \end{pmatrix}$.
