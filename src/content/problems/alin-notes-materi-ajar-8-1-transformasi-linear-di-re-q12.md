---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 12
question_label: "Pencerminan terhadap bidang-xy"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

Pencerminan terhadap bidang-$xy$ di $\mathbb{R}^3$

$$T\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} x \\ y \\ -z \end{bmatrix} = \begin{bmatrix} 1 \cdot x + 0 \cdot y + 0 \cdot z \\ 0 \cdot x + 1 \cdot y + 0 \cdot z \\ 0 \cdot x + 0 \cdot y + (-1) \cdot z \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix}.$$

matriks standard $= [T] = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}$.

a. Tentukan vektor eigen untuk nilai eigen $T$.
b. Vektor apa yang dipetakan ke vektor nol?
c. Hitung $\det(T)$.

## Hint

The standard matrix is diagonal, so the eigenvalues are its diagonal entries. Read the eigenspaces from the entries that equal each eigenvalue, and note that $T$ is its own inverse.

## Solution

The standard matrix is

$$[T] = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix},$$

which is diagonal, so its eigenvalues are $\lambda = 1$ (algebraic multiplicity $2$) and $\lambda = -1$.

a. For $\lambda = 1$, solve $([T] - I)v = 0$. The matrix $[T] - I = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -2 \end{bmatrix}$ forces $z = 0$ while $x$ and $y$ stay free. The eigenvectors are the nonzero vectors $(x, y, 0)$, which are exactly the nonzero vectors of the $xy$-plane, and they are fixed by $T$.

For $\lambda = -1$, solve $([T] + I)v = 0$. The matrix $[T] + I = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 0 \end{bmatrix}$ forces $x = y = 0$ while $z$ stays free. The eigenvectors are $(0, 0, c)$ with $c \neq 0$, the nonzero vectors on the $z$-axis, and $T$ sends each of them to its negative.

b. Solving $T(v) = 0$ gives $x = y = z = 0$. Only the zero vector is mapped to zero, since $\det([T]) = -1 \neq 0$ makes $T$ invertible.

c. The determinant of a diagonal matrix is the product of its diagonal entries:

$$\det(T) = \det([T]) = 1 \cdot 1 \cdot (-1) = -1.$$
