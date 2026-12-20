---
id: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Transformasi Linier"
paper_slug: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25"
question_number: 10
question_label: "Contoh: transformasi linier"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8 bag 1 shared Transformasi Linier komplit 27 Nov 25.pdf (p. 37)"
rubric_files: []
has_diagram: false
---
## Problem

Contoh: transformasi linier

Diberikan $f: \mathbb{R}^2 \to \mathbb{R}^2$ dengan $f(x) = Ax$, dengan

$$A = \begin{bmatrix} 5 & -6 \\ 3 & -4 \end{bmatrix}.$$

Tentukan hasil transformasi linier vektor $x$, $y$, dan $z$ berikut ini.

$$\bar{x} = \begin{pmatrix} 4 \\ 2 \end{pmatrix}, \qquad \bar{y} = \begin{pmatrix} 1 \\ 3 \end{pmatrix}, \qquad \bar{z} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}.$$

## Hint

Multiply each vector by $A$. The first component of the image is the dot product of the vector with the first row of $A$, and the second component uses the second row.

## Solution

For $\bar{x} = (4, 2)$:

$$f(\bar{x}) = \begin{bmatrix} 5 & -6 \\ 3 & -4 \end{bmatrix}\begin{pmatrix} 4 \\ 2 \end{pmatrix} = \begin{pmatrix} 5 \cdot 4 + (-6) \cdot 2 \\ 3 \cdot 4 + (-4) \cdot 2 \end{pmatrix} = \begin{pmatrix} 8 \\ 4 \end{pmatrix}.$$

For $\bar{y} = (1, 3)$:

$$f(\bar{y}) = \begin{bmatrix} 5 & -6 \\ 3 & -4 \end{bmatrix}\begin{pmatrix} 1 \\ 3 \end{pmatrix} = \begin{pmatrix} 5 \cdot 1 + (-6) \cdot 3 \\ 3 \cdot 1 + (-4) \cdot 3 \end{pmatrix} = \begin{pmatrix} -13 \\ -9 \end{pmatrix}.$$

For $\bar{z} = (2, 2)$:

$$f(\bar{z}) = \begin{bmatrix} 5 & -6 \\ 3 & -4 \end{bmatrix}\begin{pmatrix} 2 \\ 2 \end{pmatrix} = \begin{pmatrix} 5 \cdot 2 + (-6) \cdot 2 \\ 3 \cdot 2 + (-4) \cdot 2 \end{pmatrix} = \begin{pmatrix} -2 \\ -2 \end{pmatrix}.$$

Note that $f(\bar{x}) = 2\bar{x}$ and $f(\bar{z}) = -\bar{z}$, so $x$ and $z$ are eigenvectors of $A$ with eigenvalues $2$ and $-1$. Since $f(\bar{y}) = (-13, -9)$ is not a scalar multiple of $\bar{y} = (1, 3)$, the vector $y$ is not an eigenvector.
