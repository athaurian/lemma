---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q16.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : M_{22} \to M_{22}$ be defined by

$$T\left(\begin{bmatrix} a & b \\ c & d \end{bmatrix}\right) = \begin{bmatrix} 2c & a + c \\ b - 2c & d \end{bmatrix}.$$

(a) Find the eigenvalues of $T$.

(b) Find bases for the eigenspaces of $T$.

## Hint

Use the standard basis $E_{11}, E_{12}, E_{21}, E_{22}$ of $M_{22}$, then compute the characteristic polynomial and the eigenspaces of the resulting $4 \times 4$ matrix.

## Solution

With the standard basis in the order $E_{11}, E_{12}, E_{21}, E_{22}$,

$$[T] = \begin{bmatrix} 0 & 0 & 2 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & -2 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$

(a) Its characteristic polynomial is $(\lambda - 1)^2(\lambda + 1)(\lambda + 2)$, so the eigenvalues are $\lambda = 1$ (algebraic multiplicity 2), $\lambda = -1$, and $\lambda = -2$.

(b) Eigenspaces (coordinates in the standard basis):

- $\lambda = 1$: $\left\{ \begin{bmatrix} 2 & 3 \\ 1 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} \right\}$.
- $\lambda = -1$: $\left\{ \begin{bmatrix} -2 & 1 \\ 1 & 0 \end{bmatrix} \right\}$.
- $\lambda = -2$: $\left\{ \begin{bmatrix} -1 & 0 \\ 1 & 0 \end{bmatrix} \right\}$.
