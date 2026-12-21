---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 1
question_label: "Pre-test"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 5-6)"
rubric_files: []
has_diagram: false
---

## Problem

Jawablah pertanyaan berikut ini:

Diberikan matriks $A_{2\times2}$ dan vektor-vektor $\mathbf{u}$, $\mathbf{v}$, dan $\mathbf{w}$

$$A = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}, \quad \vec{u} = \begin{bmatrix} 5 \\ 4 \end{bmatrix}, \quad \vec{v} = \begin{bmatrix} 1 \\ 4 \end{bmatrix}, \quad \vec{w} = \begin{bmatrix} 0 \\ 4 \end{bmatrix}$$

Hitunglah $A\mathbf{u}$, $A\mathbf{w}$, $A\mathbf{v}$.

Manakah dari hasil kali tersebut yang hasilnya adalah vektor yang sejajar dengan vektor semula?

## Hint

Multiply the matrix by each vector, then check whether the result is a scalar multiple of the original vector.

## Solution

Compute the three products:

$$A\vec{u} = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}\begin{bmatrix} 5 \\ 4 \end{bmatrix} = \begin{bmatrix} 10 \\ 24 \end{bmatrix}, \qquad A\vec{v} = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 4 \end{bmatrix} = \begin{bmatrix} 2 \\ 8 \end{bmatrix}, \qquad A\vec{w} = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}\begin{bmatrix} 0 \\ 4 \end{bmatrix} = \begin{bmatrix} 0 \\ 4 \end{bmatrix}.$$

Compare each result with its original vector:

- $A\vec{u} = \begin{bmatrix} 10 \\ 24 \end{bmatrix} \neq k\vec{u}$ for every $k \in \mathbb{R}$: the first coordinate would force $k = 2$, but then the second coordinate would be $8$, not $24$. So $\mathbf{u}$ and $A\mathbf{u}$ are **not** parallel.
- $A\vec{v} = \begin{bmatrix} 2 \\ 8 \end{bmatrix} = 2\begin{bmatrix} 1 \\ 4 \end{bmatrix} = 2\vec{v}$. So $\mathbf{v}$ and $A\mathbf{v}$ are parallel.
- $A\vec{w} = \begin{bmatrix} 0 \\ 4 \end{bmatrix} = 1\vec{w}$. So $\mathbf{w}$ and $A\mathbf{w}$ are parallel.

This matches the printed answer: $A\mathbf{u}$ is not parallel to $\mathbf{u}$, while $A\mathbf{v} = 2\mathbf{v}$ and $A\mathbf{w} = 1\mathbf{w}$.

The two parallel cases are exactly the eigenvectors of $A$ among these vectors: $\mathbf{v}$ with eigenvalue $2$ and $\mathbf{w}$ with eigenvalue $1$.
