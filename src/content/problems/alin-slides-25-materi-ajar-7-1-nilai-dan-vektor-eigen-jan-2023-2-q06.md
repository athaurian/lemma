---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 6
question_label: "Latihan 5"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (pp. 22-23)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 5: menentukan nilai eigen

1. Diberikan matriks segitiga atas berikut ini. Tentukan nilai-nilai eigennya.

$$A = \begin{bmatrix} 1 & 1 & 3 & 0 \\ 0 & 5 & 2 & 0 \\ 0 & 0 & 6 & 7 \\ 0 & 0 & 0 & 7 \end{bmatrix}$$

2. Tentukan semua nilai eigen matriks segitiga bawah berikut ini.

$$A = \begin{bmatrix} a_{11} & 0 & \cdots & 0 \\ a_{21} & a_{22} & \cdots & 0 \\ \vdots & \vdots & \vdots & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{nn} \end{bmatrix}$$

3. Berapa nilai eigen matriks identitas?

4. Suku banyak karakteristik matriks $B$ adalah $(\lambda - 1)^3(\lambda - 1)\lambda$, berapa ukuran matriks $B$?

## Hint

For a triangular matrix, $\det(A - \lambda I)$ is the product of the diagonal entries $a_{ii} - \lambda$.

## Solution

For a triangular matrix, $A - \lambda I$ is also triangular, and its determinant is the product of its diagonal entries $\prod_i (a_{ii} - \lambda)$. The eigenvalues are therefore exactly the diagonal entries of $A$.

1. The matrix is upper triangular with diagonal entries $1, 5, 6, 7$, so the eigenvalues are $1$, $5$, $6$, and $7$.

2. The matrix is lower triangular with diagonal entries $a_{11}, a_{22}, \ldots, a_{nn}$, so those are the eigenvalues.

3. For the identity $I_n$, every diagonal entry is $1$, so $1$ is the only eigenvalue, with multiplicity $n$. The slide's key: nilai eigen matriks identitas adalah 1.

4. The polynomial $(\lambda - 1)^3(\lambda - 1)\lambda = (\lambda - 1)^4\lambda$ has degree $4 + 1 = 5$. The characteristic polynomial of an $n \times n$ matrix has degree $n$, so $B$ is $5 \times 5$.
