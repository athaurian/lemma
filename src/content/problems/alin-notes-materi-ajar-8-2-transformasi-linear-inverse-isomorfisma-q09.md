---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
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
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (pp. 18-19)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide calls T a shear, but the printed map T(x,y) = (kx,y) has standard matrix diag(k,1), a horizontal scaling. The printed map is transcribed verbatim."
  - "The printed answer Range(T) = R^2 and the two distinct eigenvalues assume k not in {0, 1}. The solution records those edge cases."
  - "The figure is a sketch of (x,y) mapping to (kx,y). It is described in the solution instead of being embedded."
---

## Problem

Latihan 2: Kernel dan range shear terhadap sumbu-x

Transformasi $T: \mathbb{R}^2 \to \mathbb{R}^2$ didefinisikan oleh $T(x, y) = (kx, y)$ untuk suatu konstanta $k$. Karena $(kx, y) = (0, 0)$ hanya jika $x = 0$ dan $y = 0$, maka $\operatorname{Kernel}(T) = \{\mathbf{0}\}$.

1. Tentukan range dan rank $T$.
2. Tentukan nilai dan vektor eigen $T$.

## Hint

Build the standard matrix of $T$ from the images of $e_1$ and $e_2$. Its determinant tells you the rank, and its eigenvalues are read from the characteristic polynomial.

## Solution

The standard matrix is

$$[T] = \begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix},$$

because $T(1,0) = (k,0)$ and $T(0,1) = (0,1)$.

**Range and rank.** The columns are $(k,0)$ and $(0,1)$. If $k \neq 0$ they are independent, so $\operatorname{Range}(T) = \mathbb{R}^2$ and $\operatorname{rank}(T) = 2$. If $k = 0$ the range is the $y$-axis and $\operatorname{rank}(T) = 1$. The printed answer $\operatorname{Range}(T) = \mathbb{R}^2$ is the case $k \neq 0$, which is the usual shear assumption.

**Eigenvalues and eigenvectors.** The characteristic polynomial is

$$\det\begin{bmatrix} k - \lambda & 0 \\ 0 & 1 - \lambda \end{bmatrix} = (k - \lambda)(1 - \lambda),$$

so the eigenvalues are $\lambda = k$ and $\lambda = 1$. For $\lambda = k$,

$$\begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ 0 \end{bmatrix} = k\begin{bmatrix} x \\ 0 \end{bmatrix},$$

so the eigenvectors for $k$ are the nonzero horizontal vectors $(x, 0)$, $x \neq 0$. For $\lambda = 1$,

$$\begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 0 \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ y \end{bmatrix},$$

so the eigenvectors for $1$ are the nonzero vertical vectors $(0, y)$, $y \neq 0$. If $k = 1$ the matrix is the identity and every nonzero vector is an eigenvector for $1$. If $k = 0$ the eigenvalue $0$ has the $x$-axis as its eigenspace.
