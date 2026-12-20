---
id: "alin-npc-lk-06-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 1
question_label: "B1"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks $A$ dan vektor $v$. Bagaimana cara menentukan apakah $v$ vektor eigen dari $A$?

## Hint

An eigenvector must be nonzero, and $Av$ must be a scalar multiple of $v$. Compare $Av$ with $v$ component by component.

## Solution

A nonzero vector $v$ is an eigenvector of $A$ when $Av = \lambda v$ for some scalar $\lambda$, and then $\lambda$ is the corresponding eigenvalue. To test a given pair $(A, v)$:

1. Check that $v \neq \mathbf{0}$: the zero vector is never an eigenvector.
2. Compute $Av$.
3. Decide whether $Av$ is a scalar multiple of $v$. If some component $v_i \neq 0$, the only possible factor is $\lambda = (Av)_i / v_i$. Then check $Av = \lambda v$ in every component.
4. Equivalently, solve $(A - \lambda I)v = \mathbf{0}$: $v$ is an eigenvector exactly when it is a nonzero solution of this homogeneous system for some $\lambda$.

For example, with $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ and $v = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$, $Av = \begin{bmatrix} 3 \\ 3 \end{bmatrix} = 3v$, so $v$ is an eigenvector with eigenvalue $3$. For $w = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $Aw = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$ is not a multiple of $w$, so $w$ is not an eigenvector.
