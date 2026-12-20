---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 13
question_label: "Contoh 12"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-2-tl-di-re-dan-nve-shared-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 39)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 12: Transformasi linier

Diberikan $f: \mathbb{R}^2 \to \mathbb{R}^2$ dengan $f(x) = Ax$, dengan $A = \begin{pmatrix} 5 & -6 \\ 3 & -4 \end{pmatrix}$

Tentukan hasil transformasi linier vektor $x$, $y$, dan $z$ berikut ini.

$$\vec{x} = \begin{pmatrix} 4 \\ 2 \end{pmatrix}, \quad \vec{y} = \begin{pmatrix} 1 \\ 3 \end{pmatrix}, \quad \vec{z} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}$$

## Hint

Multiply $A$ by each vector. A vector is an eigenvector when the result is a scalar multiple of it.

## Solution

$$f(\vec{x}) = A\vec{x} = \begin{pmatrix} 5 & -6 \\ 3 & -4 \end{pmatrix}\begin{pmatrix} 4 \\ 2 \end{pmatrix} = \begin{pmatrix} 20 - 12 \\ 12 - 8 \end{pmatrix} = \begin{pmatrix} 8 \\ 4 \end{pmatrix}$$

$$f(\vec{y}) = A\vec{y} = \begin{pmatrix} 5 & -6 \\ 3 & -4 \end{pmatrix}\begin{pmatrix} 1 \\ 3 \end{pmatrix} = \begin{pmatrix} 5 - 18 \\ 3 - 12 \end{pmatrix} = \begin{pmatrix} -13 \\ -9 \end{pmatrix}$$

$$f(\vec{z}) = A\vec{z} = \begin{pmatrix} 5 & -6 \\ 3 & -4 \end{pmatrix}\begin{pmatrix} 2 \\ 2 \end{pmatrix} = \begin{pmatrix} 10 - 12 \\ 6 - 8 \end{pmatrix} = \begin{pmatrix} -2 \\ -2 \end{pmatrix}$$

Now compare each image with its input:

- $f(\vec{x}) = 2\vec{x}$, so $\vec{x}$ is an eigenvector with eigenvalue $2$.
- $f(\vec{z}) = -1\vec{z}$, so $\vec{z}$ is an eigenvector with eigenvalue $-1$.
- $f(\vec{y}) = (-13, -9)$ is not a scalar multiple of $\vec{y} = (1, 3)$: a multiple would need $-13 = k$ and $-9 = 3k$, which cannot both hold. So $\vec{y}$ is not an eigenvector.

This agrees with the labels on the slide.
