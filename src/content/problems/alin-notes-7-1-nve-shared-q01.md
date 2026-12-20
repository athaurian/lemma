---
id: "alin-notes-7-1-nve-shared-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 1
question_label: "3"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-7-1-nve-shared-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide displays w as well, but the task and the printed answer only cover u, x, y and z. w is checked in the solution and is not an eigenvector either."
---

## Problem

Apakah $v$ vektor eigen dari $A$?

Tentukan apakah $u$, $x$, $y$, $z$ merupakan vektor eigen $A$.

$$A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{bmatrix}, \quad u = \begin{bmatrix} 0 \\ -2 \\ 2 \end{bmatrix}, \quad x = \begin{bmatrix} -4 \\ -6 \\ 2 \end{bmatrix}, \quad y = \begin{bmatrix} -2 \\ 1 \\ 1 \end{bmatrix}, \quad z = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}, \quad w = \begin{bmatrix} 2 \\ 1 \\ 0 \end{bmatrix}$$

## Hint

A nonzero vector $v$ is an eigenvector of $A$ when $Av = \lambda v$ for some scalar $\lambda$, that is, when $Av$ is a scalar multiple of $v$. The zero vector never counts.

## Solution

Compute each product $Av$.

- $Au = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix} = 0 \cdot u$, so $u$ is an eigenvector with eigenvalue $0$.
- $Ax = \begin{bmatrix} -8 \\ -12 \\ 4 \end{bmatrix} = 2x$, so $x$ is an eigenvector with eigenvalue $2$.
- $Ay = \begin{bmatrix} 0 \\ 6 \\ 6 \end{bmatrix}$. If this were a multiple $k y$, the first coordinate would give $-2k = 0$, so $k = 0$, but the second coordinate is $6 \neq 0$. So $y$ is not an eigenvector.
- $z = 0$ is the zero vector. Since an eigenvector must be nonzero, $z$ is not an eigenvector.
- $w$ is displayed but not asked about. $Aw = \begin{bmatrix} 3 \\ 3 \\ -3 \end{bmatrix}$, which is not a multiple of $w$ (the first two coordinates would force $k = \frac{3}{2}$ and $k = 3$ at once), so $w$ is not an eigenvector.

These agree with the printed answer: $x$ corresponds to eigenvalue $2$, $u$ to eigenvalue $0$, $y$ is not an eigenvector, and $z$ is the zero vector.
