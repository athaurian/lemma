---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 8
question_label: "Latihan 5"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 28-29)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 5: menentukan nilai eigen

1. Diberikan matriks segitiga atas berikut ini. Tentukan nilai-nilai eigennya.

$$A = \begin{pmatrix} 1 & 1 & 3 & 0 \\ 0 & 5 & 2 & 0 \\ 0 & 0 & 6 & 7 \\ 0 & 0 & 0 & 7 \end{pmatrix}$$

2. Tentukan semua nilai eigen matriks segitiga bawah berikut ini.

$$A = \begin{pmatrix} a_{11} & 0 & \cdots & 0 \\ a_{21} & a_{22} & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{nn} \end{pmatrix}$$

3. Berapa nilai eigen matriks identitas?

4. Suku banyak karakteristik matriks $B$ adalah $(\lambda-1)^3(\lambda-1)\lambda$, berapa ukuran matriks $B$?

## Hint

For a triangular matrix, $\det(A - \lambda I)$ is the product of the diagonal entries $a_{ii} - \lambda$. For part 4, compare the degree of the polynomial with the size of the matrix.

## Solution

**1.** The matrix is upper triangular, so

$$\det(A - \lambda I) = (1 - \lambda)(5 - \lambda)(6 - \lambda)(7 - \lambda).$$

The eigenvalues are the diagonal entries: $1$, $5$, $6$ and $7$.

**2.** The matrix is lower triangular, so

$$\det(A - \lambda I) = (a_{11} - \lambda)(a_{22} - \lambda)\cdots(a_{nn} - \lambda).$$

The eigenvalues are $a_{11}, a_{22}, \ldots, a_{nn}$.

**3.** For the identity matrix $I_n$, $\det(I_n - \lambda I) = (1 - \lambda)^n$, so the only eigenvalue is $1$, with multiplicity $n$.

**4.** The characteristic polynomial has degree

$$3 + 1 + 1 = 5,$$

so $B$ is a $5 \times 5$ matrix. Note that the factor $(\lambda-1)^3(\lambda-1)$ is $(\lambda-1)^4$, the eigenvalue $1$ has multiplicity $4$ and the eigenvalue $0$ has multiplicity $1$.
