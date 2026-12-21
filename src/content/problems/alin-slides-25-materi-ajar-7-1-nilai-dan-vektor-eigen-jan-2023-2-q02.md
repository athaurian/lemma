---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 2
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (p. 12)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 1: vektor nol dan nilai eigen nol

a. Mengapa disyaratkan vektor eigen tidak boleh nol?

b. Apakah nilai eigen bisa bernilai nol?

## Hint

Test what happens to the eigenvalue equation when the vector is the zero vector, and relate a zero eigenvalue to the determinant.

## Solution

**a.** For the zero vector, $A\vec{x} = \lambda\vec{x}$ is true for every matrix $A$ and every scalar $\lambda$, because $A0 = 0 = \lambda 0$. If the zero vector counted as an eigenvector then every scalar would be an eigenvalue of every matrix, and the equation would say nothing about $A$ or $\lambda$. Requiring $\vec{x} \ne 0$ is what makes the equation informative. The slide's answer uses the same reasoning with the notation $A_{n\times n}$ and $Ax = \lambda x$.

**b.** Yes, an eigenvalue can be zero. If $0$ is an eigenvalue of $A$, then $\det(A - 0I) = \det(A) = 0$, so $A$ is singular and has no inverse. The converse is true too: if $A$ is singular then $0$ is an eigenvalue. For example, $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ has eigenvalues $1$ and $0$. The slide states: "Nilai eigen bisa nol. Jika matriks memiliki nilai eigen nol maka matriks tersebut tidak mempunyai inverse."
