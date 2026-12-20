---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 9
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (pp. 28-29)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide states Kernel(T) = {0} and Range(T) = R^2, which hold only for k not equal to 0. The k = 0 and k = 1 edge cases are handled in the solution."
---

## Problem

Latihan 2: Kernel dan range shear terhadap sumbu-x

Diketahui $T(x, y) = (kx, y)$, sehingga $(kx, y) = (0, 0)$ hanya jika $x = 0$ dan $y = 0$, maka $Kernel(T) = \{0\}$.

Latihan:

1. Tentukan range dan rank $T$
2. Tentukan nilai dan vektor eigen $T$

## Hint

The standard matrix is diagonal. Its determinant controls the range, and its diagonal entries are the eigenvalues.

## Solution

The standard matrix is $[T] = \begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}$, since $T(e_1) = (k, 0)$ and $T(e_2) = (0, 1)$.

1. If $k \neq 0$, then $\det[T] = k \neq 0$, so $T$ is invertible and

$$\operatorname{Range}(T) = R^2, \qquad \operatorname{rank}(T) = 2.$$

If $k = 0$, then $T(x, y) = (0, y)$ is the projection on the $y$-axis, so the range is the $y$-axis and rank$(T) = 1$. The printed answer $Range(T) = R^2$ assumes $k \neq 0$.

2. The characteristic polynomial is

$$\det\begin{bmatrix} k - \lambda & 0 \\ 0 & 1 - \lambda \end{bmatrix} = (k - \lambda)(1 - \lambda),$$

so the eigenvalues are $\lambda = k$ and $\lambda = 1$. For $k \neq 1$:

- eigenvalue $k$: $(T - kI)(x, y) = (0, (1-k)y)$, which vanishes exactly when $y = 0$. The eigenspace is the $x$-axis, so the eigenvectors are the nonzero horizontal vectors.
- eigenvalue $1$: $(T - I)(x, y) = ((k-1)x, 0)$, which vanishes exactly when $x = 0$. The eigenspace is the $y$-axis, so the eigenvectors are the nonzero vertical vectors.

Edge cases: if $k = 1$, then $T$ is the identity. Then $\lambda = 1$ is a double eigenvalue and every nonzero vector is an eigenvector. If $k = 0$, the eigenvalue $0$ has the $x$-axis as eigenspace (it is the kernel) while $1$ has the $y$-axis.

These agree with the printed answers on the Jawaban Latihan 2 slide, for $k \neq 0$ and $k \neq 1$.
