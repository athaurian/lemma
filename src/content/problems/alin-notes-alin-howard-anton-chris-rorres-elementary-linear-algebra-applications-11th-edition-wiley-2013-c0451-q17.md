---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, find a unitary matrix $P$ that diagonalizes the Hermitian matrix $A$, and determine $P^{-1}AP$.

14. $A = \begin{bmatrix} 3 & -i \\ i & 3 \end{bmatrix}$

## Hint

The eigenvalues are $2$ and $4$. Each eigenspace is one-dimensional, so normalize a single eigenvector for each.

## Solution

The characteristic polynomial is $(3-\lambda)^2 - (-i)(i) = (3-\lambda)^2 - 1$, so the eigenvalues are $\lambda = 2$ and $\lambda = 4$.

For $\lambda = 2$: $(A-2I)\mathbf{v} = 0$ gives $x - iy = 0$, so $x = iy$ and $\mathbf{v}_1 = (i,\ 1)$.

For $\lambda = 4$: $(A-4I)\mathbf{v} = 0$ gives $-x - iy = 0$, so $x = -iy$ and $\mathbf{v}_2 = (-i,\ 1)$.

Both vectors have norm $\sqrt2$, hence
$$P = \frac{1}{\sqrt{2}}\begin{bmatrix} i & -i \\ 1 & 1 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 2 & 0 \\ 0 & 4 \end{bmatrix}.$$
The columns of $P$ are orthonormal, so $P$ is unitary.
