---
id: "alin-ik22-lk-06-q09"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 9
language: "id"
question_label: "9"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Kapan matriks persegi dapat didiagonalkan?

## Hint

Diagonalization needs a basis of eigenvectors, so compare the number of independent eigenvectors with the order of the matrix.

## Solution

An $n \times n$ matrix $A$ is diagonalizable when there exist an invertible matrix $P$ and a diagonal matrix $D$ with $A = P D P^{-1}$, equivalently when $A$ has $n$ linearly independent eigenvectors. In that case the columns of $P$ are those eigenvectors and the diagonal entries of $D$ are the corresponding eigenvalues.

Equivalently, $A$ is diagonalizable if and only if for every eigenvalue the geometric multiplicity equals the algebraic multiplicity, that is if and only if the eigenspaces together span $\mathbb{R}^n$.

A sufficient (not necessary) condition is that $A$ has $n$ distinct eigenvalues, since eigenvectors from distinct eigenspaces are linearly independent.
