---
id: "alin-notes-7-1-nve-shared-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 18
question_label: "Latihan: Jelaskan"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 44)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan: Jelaskan

1. Apakah mungkin $0$ merupakan nilai eigen suatu matriks persegi?
2. Apakah mungkin vektor nol merupakan vektor eigen?
3. Berapa nilai eigen matriks identitas?
4. Apakah matriks nol persegi mempunyai nilai eigen?
5. Bagaimana menentukan nilai eigen matriks diagonal?

## Hint

Go back to the definition $Av = \lambda v$ with $v \neq 0$ for each item.

## Solution

**1. Ya.** Any singular square matrix has $0$ as an eigenvalue, because $\det(A - 0I) = \det(A) = 0$. The simplest example is the zero matrix; another is $A = \begin{bmatrix} 0 & 1 \\ 0 & 2 \end{bmatrix}$.

**2. Tidak.** An eigenvector must be nonzero. For $v = 0$, $Av = \lambda v$ holds for every $\lambda$, so the zero vector carries no eigenvalue information.

**3.** The identity $I_n$ has the single eigenvalue $1$, with multiplicity $n$: $\det(I_n - \lambda I) = (1 - \lambda)^n$.

**4. Ya.** For the zero matrix, $0 \cdot v = 0 = 0v$ for every nonzero $v$, so $0$ is an eigenvalue, with multiplicity $n$.

**5.** A diagonal matrix $A = \operatorname{diag}(d_1, \dots, d_n)$ has $\det(A - \lambda I) = (d_1 - \lambda)\cdots(d_n - \lambda)$, so its eigenvalues are exactly the diagonal entries $d_1, \dots, d_n$.
