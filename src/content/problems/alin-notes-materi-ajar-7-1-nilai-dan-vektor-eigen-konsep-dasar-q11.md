---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 11
question_label: "Latihan 7"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 32)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 7

Tentukan apakah pernyataan di bawah ini bernilai benar atau salah

1. Suatu matriks mungkin memiliki nilai eigen nol, dan vektor nol pasti bukan vektor eigen untuk matriks manapun.
2. Vektor $\mathbf{x}$ dan $\mathbf{y}$ adalah vektor eigen $A$, maka $\mathbf{x} = \mathbf{y}$.
3. $\lambda_1$ dan $\lambda_2$ adalah nilai-nilai eigen $A$, maka $\det(A - \lambda_1 I) = \det(A - \lambda_2 I)$.

## Hint

Test each statement against the definition $Av = \lambda v$ with $v \neq 0$, and look for small counterexamples.

## Solution

**1. BENAR.** An eigenvalue may be zero: for $A = \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}$ we have $A\begin{bmatrix} 0 \\ 1 \end{bmatrix} = 0$. The zero vector, however, is never an eigenvector, because $A0 = 0 = \lambda 0$ for every $\lambda$. The printed note adds that a matrix with eigenvalue zero is singular, which is correct: an eigenvalue $0$ means a nontrivial solution of $Ax = 0$, so $A$ has no inverse.

**2. SALAH.** Two eigenvectors of $A$ need not be equal. For $A = I$ and $\mathbf{x} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $\mathbf{y} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ both are eigenvectors with eigenvalue $1$, but $\mathbf{x} \neq \mathbf{y}$.

**3. BENAR.** If $\lambda_1$ and $\lambda_2$ are eigenvalues, then $\det(A - \lambda_1 I) = 0$ and $\det(A - \lambda_2 I) = 0$, so the two determinants are equal. (If $\lambda_1 = \lambda_2$ this is immediate.)
