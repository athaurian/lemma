---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 8
question_label: "Latihan 6"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (p. 25)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide says 'dua vektor tak nol' but lists three nonzero vectors u, x, y. w is displayed without being named in the task."
  - "The task asks for a sketch, but the source provides no figure, so the solution describes the vectors instead of embedding a diagram."
---

## Problem

Latihan 6: menentukan vektor eigen

Diberikan matriks $A$ dan dua vektor tak nol $\vec{u}$, $\vec{x}$, $\vec{y}$ dan vektor nol $\vec{z}$. Tentukan apakah $\vec{u}$, $\vec{x}$, $\vec{y}$, $\vec{z}$ merupakan vektor eigen $A$.

$$A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{bmatrix}, \quad \vec{u} = \begin{bmatrix} 0 \\ -2 \\ 2 \end{bmatrix}, \quad \vec{x} = \begin{bmatrix} -4 \\ -6 \\ 2 \end{bmatrix}, \quad \vec{y} = \begin{bmatrix} -2 \\ 1 \\ 1 \end{bmatrix}, \quad \vec{z} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}, \quad \vec{w} = \begin{bmatrix} 2 \\ 1 \\ 0 \end{bmatrix}$$

- Tentukan dan gambarkan vektor-vektor $\vec{u}$, $\vec{x}$, $\vec{y}$, $\vec{z}$ dan $A\vec{u}$, $A\vec{x}$, $A\vec{y}$, $A\vec{z}$
- [Petunjuk: $\vec{x}$ vektor eigen bersesuaian dengan nilai eigen 2, $\vec{u}$ vektor eigen dengan nilai eigen nol, $\vec{y}$ bukan vektor eigen, $\vec{z}$ vektor nol, jadi bukan vektor eigen.]

## Hint

A nonzero vector $v$ is an eigenvector when $Av = \lambda v$ for a scalar $\lambda$, that is, when $Av$ is a scalar multiple of $v$.

## Solution

Compute each product:

$$A\vec{u} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix} = 0\vec{u}, \qquad A\vec{x} = \begin{bmatrix} -8 \\ -12 \\ 4 \end{bmatrix} = 2\vec{x}.$$

$$A\vec{y} = \begin{bmatrix} 0 \\ 6 \\ 6 \end{bmatrix}, \qquad A\vec{z} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$

- $\vec{u}$ is an eigenvector with eigenvalue $0$.
- $\vec{x}$ is an eigenvector with eigenvalue $2$.
- $\vec{y}$ is not an eigenvector. If $A\vec{y} = k\vec{y}$, then the first coordinate gives $0 = -2k$, so $k = 0$, but the second coordinate is $6 \ne 0$.
- $\vec{z} = 0$ is the zero vector, and an eigenvector must be nonzero, so $\vec{z}$ is not an eigenvector.
- $\vec{w}$ is displayed but not named in the task. $A\vec{w} = \begin{bmatrix} 3 \\ 3 \\ -3 \end{bmatrix}$, which is not a scalar times $\vec{w}$, so $\vec{w}$ is not an eigenvector either.

For the sketch, the source gives no figure. In $\mathbb{R}^3$:

- $\vec{u}$ maps to the origin.
- $\vec{x}$ maps to the parallel vector $(-8, -12, 4)$, twice as long.
- $\vec{y}$ maps to $(0, 6, 6)$, in a different direction.
- $\vec{z}$ is the origin.
