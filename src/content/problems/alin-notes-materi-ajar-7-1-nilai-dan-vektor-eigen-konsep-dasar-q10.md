---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 10
question_label: "Latihan 6"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 31)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 12)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide says 'dua vektor tak nol' but lists three nonzero vectors u, x, y. w is displayed without being named in the task."
  - "The task asks for a sketch, but the source provides no figure, so the solution describes the vectors instead of embedding a diagram."
---

## Problem

Latihan 6: menentukan vektor eigen

Diberikan matriks $A$ dan dua vektor tak nol $\mathbf{u}$, $\mathbf{x}$, $\mathbf{y}$ dan vektor nol $\mathbf{z}$. Tentukan apakah $\mathbf{u}$, $\mathbf{x}$, $\mathbf{y}$, $\mathbf{z}$ merupakan vektor eigen $A$.

$$A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{pmatrix}, \quad \vec{u} = \begin{pmatrix} 0 \\ -2 \\ 2 \end{pmatrix}, \quad \vec{x} = \begin{pmatrix} -4 \\ -6 \\ 2 \end{pmatrix}, \quad \vec{y} = \begin{pmatrix} -2 \\ 1 \\ 1 \end{pmatrix}, \quad \vec{z} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}, \quad \vec{w} = \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix}$$

- Tentukan dan gambarkan vektor-vektor $\mathbf{u}$, $\mathbf{x}$, $\mathbf{y}$, $\mathbf{z}$ dan $A\mathbf{u}$, $A\mathbf{x}$, $A\mathbf{y}$, $A\mathbf{z}$
- [Petunjuk: $\mathbf{x}$ vektor eigen bersesuaian dengan nilai eigen 2, $\mathbf{u}$ vektor eigen dengan nilai eigen nol, $\mathbf{y}$ bukan vektor eigen, $\mathbf{z}$ vektor nol, jadi bukan vektor eigen.]

## Hint

A nonzero vector $v$ is an eigenvector when $Av = \lambda v$ for some scalar $\lambda$, that is, when $Av$ is a scalar multiple of $v$.

## Solution

Compute each product:

$$A\vec{u} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} = 0\vec{u}, \qquad A\vec{x} = \begin{pmatrix} -8 \\ -12 \\ 4 \end{pmatrix} = 2\vec{x}.$$

$$A\vec{y} = \begin{pmatrix} 0 \\ 6 \\ 6 \end{pmatrix}, \qquad A\vec{z} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}.$$

- $\mathbf{u}$ is an eigenvector with eigenvalue $0$.
- $\mathbf{x}$ is an eigenvector with eigenvalue $2$.
- $\mathbf{y}$ is not an eigenvector: if $A\mathbf{y} = k\mathbf{y}$, then the first coordinate gives $0 = -2k$, so $k = 0$, but the second coordinate is $6 \neq 0$.
- $\mathbf{z} = 0$ is the zero vector, and an eigenvector must be nonzero, so $\mathbf{z}$ is not an eigenvector.
- $\mathbf{w}$ is displayed but not asked about. $A\vec{w} = \begin{pmatrix} 3 \\ 3 \\ -3 \end{pmatrix}$, which is not a multiple of $\mathbf{w}$, so $\mathbf{w}$ is not an eigenvector either.

These agree with the printed hint.

For the sketch:

- $\mathbf{u} = (0,-2,2)$ maps to the origin.
- $\mathbf{x} = (-4,-6,2)$ maps to the parallel vector $(-8,-12,4)$, twice as long.
- $\mathbf{y} = (-2,1,1)$ maps to $(0,6,6)$, in a different direction.
- $\mathbf{z}$ is the origin.
