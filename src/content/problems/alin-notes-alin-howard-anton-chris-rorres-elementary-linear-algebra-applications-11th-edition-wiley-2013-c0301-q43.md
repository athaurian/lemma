---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q43.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
---

## Problem

Various advanced texts in linear algebra prove the following determinant criterion for rank: The rank of a matrix $A$ is $r$ if and only if $A$ has some $r \times r$ submatrix with a nonzero determinant, and all square submatrices of larger size have determinant zero. [Note: A submatrix of $A$ is any matrix obtained by deleting rows or columns of $A$. The matrix $A$ itself is also considered to be a submatrix of $A$.] In each part, use this criterion to find the rank of the matrix.

(a) $\begin{bmatrix} 1 & 2 & 0 \\ 2 & 4 & 1 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \end{bmatrix}$

(c) $\begin{bmatrix} 1 & 0 & 1 \\ 2 & -1 & 3 \\ 3 & -1 & 4 \end{bmatrix}$

(d) $\begin{bmatrix} 1 & -1 & 2 & 0 \\ 3 & 1 & 0 & 0 \\ -1 & 2 & 4 & 0 \end{bmatrix}$

## Hint

Look for the largest square submatrix with a nonzero determinant, and check that every larger one has determinant zero.

## Solution

(a) The submatrix formed by columns $1$ and $3$ is $\begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}$, with determinant $1 \ne 0$, so the rank is at least $2$. The matrix has only two rows, so there is no $3 \times 3$ submatrix. Hence the rank is $2$.

(b) The second row is twice the first, so every $2 \times 2$ submatrix has determinant zero. The entry $1$ is a $1 \times 1$ submatrix with nonzero determinant, so the rank is $1$.

(c) Expanding along the first row, the determinant of the whole matrix is

$$1(-4 + 3) - 0 + 1(-2 + 3) = -1 + 1 = 0,$$

so the only $3 \times 3$ submatrix has determinant zero. But the $2 \times 2$ submatrix formed by rows $1, 2$ and columns $1, 2$ is $\begin{bmatrix} 1 & 0 \\ 2 & -1 \end{bmatrix}$, with determinant $-1 \ne 0$. Hence the rank is $2$.

(d) The $3 \times 3$ submatrix formed by columns $1, 2, 3$ is

$$\begin{bmatrix} 1 & -1 & 2 \\ 3 & 1 & 0 \\ -1 & 2 & 4 \end{bmatrix},$$

whose determinant is $1(4 - 0) - (-1)(12 - 0) + 2(6 + 1) = 4 + 12 + 14 = 30 \ne 0$. The matrix has only three rows, so there is no $4 \times 4$ submatrix. Hence the rank is $3$.
