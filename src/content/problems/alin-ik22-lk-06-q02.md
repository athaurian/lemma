---
id: "alin-ik22-lk-06-q02"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 2
language: "id"
question_label: "2"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks $A$ berordo nxn dan vektor $a$ di $\mathbb{R}^n$. Bagaimana prosedur menentukan apakah $a$ vektor eigen dari $A$?

## Hint

An eigenvector must be nonzero, and its image under $A$ must be a scalar multiple of itself. Compute $Aa$ and test whether $Aa$ and $a$ are linearly dependent.

## Solution

The procedure is:

1. Check that $a \neq 0$. The zero vector is never an eigenvector, because $A0 = \lambda 0$ holds for every $\lambda$.
2. Compute $Aa$.
3. Test whether $Aa$ is a scalar multiple of $a$, that is whether some scalar $\lambda$ satisfies $Aa = \lambda a$. If a component $a_i \neq 0$, the only candidate is $\lambda = \dfrac{(Aa)_i}{a_i}$. Check that candidate on every component, or equivalently check that $a$ and $Aa$ are linearly dependent (in $\mathbb{R}^2$, $\det\begin{bmatrix} a & Aa \end{bmatrix} = 0$).
4. If such a $\lambda$ exists, then $a$ is an eigenvector of $A$ with eigenvalue $\lambda$. If not, $a$ is not an eigenvector of $A$.

Equivalently, $a$ is an eigenvector of $A$ if and only if $a \neq 0$ and the homogeneous system $(A - \lambda I)x = 0$ has the nonzero solution $x = a$ for some $\lambda$. That happens exactly when $\det(A - \lambda I) = 0$ and $a \in \operatorname{null}(A - \lambda I)$.
