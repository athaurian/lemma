---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 11
question_label: "Pencerminan terhadap garis y=x"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 40)"
rubric_files: []
has_diagram: false
---

## Problem

Pencerminan terhadap garis $y = x$ di $\mathbb{R}^2$

$$T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} y \\ x \end{bmatrix} = \begin{bmatrix} 0 \cdot x + 1 \cdot y \\ 1 \cdot x + 0 \cdot y \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}.$$

Nilai-nilai eigen dari $T$ adalah $1$ dan $-1$. Vektor $(a, a)$ dengan $a \neq 0$ adalah vektor eigen yang bersesuaian dengan nilai eigen $1$.

a. Tentukan vektor eigen untuk nilai eigen $-1$.
b. Vektor apa yang dipetakan ke vektor nol?
c. Hitung $\det(T)$.

## Hint

With $[T] = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, solve $([T] - \lambda I)v = 0$ for $\lambda = -1$, and $[T]v = 0$ for the kernel. The determinant is $ad - bc$.

## Solution

The standard matrix is $[T] = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, and $T$ swaps the two coordinates.

a. For $\lambda = -1$, solve $([T] + I)v = 0$:

$$\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \implies x + y = 0.$$

So the eigenvectors are $(a, -a)$ with $a \neq 0$, the line $y = -x$. Check: $T(a, -a) = (-a, a) = -1 \cdot (a, -a)$.

b. Solving $T(v) = 0$ means $(y, x) = (0, 0)$, hence $x = y = 0$. Only the zero vector is mapped to the zero vector, because $\det([T]) = -1 \neq 0$ makes $T$ invertible and its kernel trivial.

c. $\det(T) = \det\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = 0 \cdot 0 - 1 \cdot 1 = -1$.
