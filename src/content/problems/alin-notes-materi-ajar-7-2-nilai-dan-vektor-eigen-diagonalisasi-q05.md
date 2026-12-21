---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 5
question_label: "24b"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 12)"
rubric_files: []
has_diagram: false
---

## Problem

24b. Diketahui terdapat basis dari $R^n$ yang terdiri atas vektor-vektor eigen dari $A$.

Apakah $A$ dapat didiagonalkan?

## Hint

A basis of $R^n$ has exactly $n$ vectors. Count the linearly independent eigenvectors and compare with Theorem 7.4.

## Solution

Ya.

Let $\{\mathbf{p}_1, \mathbf{p}_2, \dots, \mathbf{p}_n\}$ be a basis of $R^n$ consisting of eigenvectors of $A$, with $A\mathbf{p}_j = \lambda_j \mathbf{p}_j$. A basis is linearly independent, so $A$ has $n$ linearly independent eigenvectors. By Theorem 7.4, an $n \times n$ matrix is diagonalizable if and only if it has $n$ linearly independent eigenvectors, hence $A$ is diagonalizable.

Explicitly, form $P = \begin{pmatrix} \mathbf{p}_1 & \mathbf{p}_2 & \dots & \mathbf{p}_n \end{pmatrix}$. Since its columns are linearly independent, $P$ is invertible, and $AP = PD$ with $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$, so $P^{-1}AP = D$.
