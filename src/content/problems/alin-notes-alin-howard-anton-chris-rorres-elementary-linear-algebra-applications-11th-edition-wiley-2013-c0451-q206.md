---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q206"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q206.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

16. Let $T: M_{22} \to M_{22}$ be defined by
$$T\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} 2c & a + c \\ b - 2c & d \end{bmatrix}$$
(a) Find the eigenvalues of $T$.
(b) Find bases for the eigenspaces of $T$.

## Hint

Compute the matrix of $T$ relative to the standard basis $e_{11}, e_{12}, e_{21}, e_{22}$ of $M_{22}$, then find its characteristic polynomial, eigenvalues and eigenvectors, and translate the eigenvectors back into matrices.

## Solution

(a) Apply $T$ to the standard basis:
$$T(e_{11}) = e_{12}, \quad T(e_{12}) = e_{21}, \quad T(e_{21}) = 2e_{11} + e_{12} - 2e_{21}, \quad T(e_{22}) = e_{22}.$$
Hence
$$[T] = \begin{bmatrix} 0 & 0 & 2 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & -2 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
Expanding, $\det(\lambda I - [T]) = (\lambda - 1)^2(\lambda + 1)(\lambda + 2)$, so the eigenvalues are $\lambda = 1$ (multiplicity $2$), $\lambda = -1$ and $\lambda = -2$.

(b) Solving $([T] - \lambda I)\mathbf{v} = 0$ for each eigenvalue and translating the coordinate vectors back to matrices:
- $\lambda = 1$: basis $\left\{ \begin{bmatrix} 2 & 3 \\ 1 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} \right\}$.
- $\lambda = -1$: basis $\left\{ \begin{bmatrix} -2 & 1 \\ 1 & 0 \end{bmatrix} \right\}$.
- $\lambda = -2$: basis $\left\{ \begin{bmatrix} -1 & 0 \\ 1 & 0 \end{bmatrix} \right\}$.

For example, $T\begin{bmatrix} 2 & 3 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 2 & 3 \\ 1 & 0 \end{bmatrix}$ and $T\begin{bmatrix} -1 & 0 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 2 & 0 \\ -2 & 0 \end{bmatrix} = -2\begin{bmatrix} -1 & 0 \\ 1 & 0 \end{bmatrix}$.
