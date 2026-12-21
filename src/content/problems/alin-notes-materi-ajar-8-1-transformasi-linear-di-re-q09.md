---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 9
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 33)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 5: transformasi linear

Diberikan $f: \mathbb{R}^2 \to \mathbb{R}^2$ dengan $f(x) = Ax$, dengan

$$A = \begin{bmatrix} 5 & -6 \\ 3 & -4 \end{bmatrix}.$$

Tentukan hasil transformasi linear vektor $x$, $y$, dan $z$ berikut ini.

$$\vec{x} = \begin{bmatrix} 4 \\ 2 \end{bmatrix}, \qquad \vec{y} = \begin{bmatrix} 1 \\ 3 \end{bmatrix}, \qquad \vec{z} = \begin{bmatrix} 2 \\ 2 \end{bmatrix}.$$

## Hint

Multiply $A$ by each vector. A vector is an eigenvector when the result is a scalar multiple of the original.

## Solution

For $\vec{x} = (4, 2)$:

$$f(\vec{x}) = \begin{bmatrix} 5 & -6 \\ 3 & -4 \end{bmatrix}\begin{bmatrix} 4 \\ 2 \end{bmatrix} = \begin{bmatrix} 20 - 12 \\ 12 - 8 \end{bmatrix} = \begin{bmatrix} 8 \\ 4 \end{bmatrix} = 2\begin{bmatrix} 4 \\ 2 \end{bmatrix},$$

so $\vec{x}$ is an eigenvector of $A$ with eigenvalue $2$.

For $\vec{y} = (1, 3)$:

$$f(\vec{y}) = \begin{bmatrix} 5 & -6 \\ 3 & -4 \end{bmatrix}\begin{bmatrix} 1 \\ 3 \end{bmatrix} = \begin{bmatrix} 5 - 18 \\ 3 - 12 \end{bmatrix} = \begin{bmatrix} -13 \\ -9 \end{bmatrix}.$$

This is not a scalar multiple of $(1, 3)$. A multiple would have the form $\lambda(1, 3) = (\lambda, 3\lambda)$, and the first component forces $\lambda = -13$, which gives second component $-39$ instead of $-9$. Therefore $\vec{y}$ is not an eigenvector of $A$.

For $\vec{z} = (2, 2)$:

$$f(\vec{z}) = \begin{bmatrix} 5 & -6 \\ 3 & -4 \end{bmatrix}\begin{bmatrix} 2 \\ 2 \end{bmatrix} = \begin{bmatrix} 10 - 12 \\ 6 - 8 \end{bmatrix} = \begin{bmatrix} -2 \\ -2 \end{bmatrix} = -1\begin{bmatrix} 2 \\ 2 \end{bmatrix},$$

so $\vec{z}$ is an eigenvector of $A$ with eigenvalue $-1$.

The eigenvalues of $A$ are exactly $2$ and $-1$, the roots of $\det(A - \lambda I) = (5 - \lambda)(-4 - \lambda) + 18 = \lambda^2 - \lambda - 2$.
