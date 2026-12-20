---
id: "alin-uas-notes-alin-uas-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 16
question_label: "Contoh 4"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-notes-alin-uas-q16.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 14)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide title says 'mendiagonalisasi matriks identitas' but the matrix shown is A = 2I, not I."
---

## Problem

Contoh 4: mendiagonalisasi matriks identitas. Diagonalisasi $A_{n \times n}$
$$A = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$$

## Hint

The matrix is $A = 2I$, so $A - 2I$ is the zero matrix. What does that say about the eigenspace and its dimension?

## Solution

Here $A = 2I$. Its characteristic polynomial is
$$\det(A - \lambda I) = \begin{vmatrix} 2-\lambda & 0 \\ 0 & 2-\lambda \end{vmatrix} = (2-\lambda)^2,$$
so the only eigenvalue is $\lambda = 2$, with algebraic multiplicity $2$.

The eigenspace is
$$E_2 = \operatorname{Null}(A - 2I) = \operatorname{Null}\begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = \mathbb{R}^2,$$
with basis $\left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \end{bmatrix} \right\}$. The geometric multiplicity is $2$, equal to the algebraic multiplicity, so $A$ is diagonalizable.

Taking
$$P = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I, \qquad D = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix} = 2I,$$
gives $P^{-1}AP = A = 2I = D$. In fact any invertible $P$ works, because $P^{-1}(2I)P = 2I = D$: the matrix is already diagonal.