---
id: "alin-notes-7-1-nve-shared-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 16
question_label: "19"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-7-1-nve-shared-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 41)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 42)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Over R the matrix has no eigenvalues. The slide's solution works over C (ruang vektor C) and lists the roots i and -i."
---

## Problem

19. Apakah matriks berikut mempunyai nilai eigen?

$$A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$

## Hint

Solve $\det(A - \lambda I) = 0$. Look carefully at the roots of the characteristic polynomial.

## Solution

$$A - \lambda I = \begin{bmatrix} -\lambda & -1 \\ 1 & -\lambda \end{bmatrix}, \qquad \det(A - \lambda I) = (-\lambda)(-\lambda) - (-1)(1) = \lambda^2 + 1.$$

The characteristic equation is $\lambda^2 + 1 = 0$, whose roots are $\lambda = i$ and $\lambda = -i$. There are no real eigenvalues, but over $\mathbb{C}$ the eigenvalues are $i$ and $-i$.

Check the complex eigenvectors:

$$A\begin{bmatrix} 1 \\ -i \end{bmatrix} = \begin{bmatrix} i \\ 1 \end{bmatrix} = i\begin{bmatrix} 1 \\ -i \end{bmatrix}, \qquad A\begin{bmatrix} 1 \\ i \end{bmatrix} = \begin{bmatrix} -i \\ 1 \end{bmatrix} = -i\begin{bmatrix} 1 \\ i \end{bmatrix}.$$

So the answer is yes over $\mathbb{C}$ (the slide's "ruang vektor $\mathbb{C}$") and no over $\mathbb{R}$: the matrix has no real eigenvalues.
