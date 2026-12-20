---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 3
question_label: "dapat didiagonalkan?"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-7-2b-diagonalisasi-nov-25-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.2b Diagonalisasi Nov 25.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

dapat didiagonalkan?

$$B = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

## Hint

$B$ is upper triangular, so its eigenvalues are the diagonal entries. Compare the dimension of the eigenspace with the algebraic multiplicity.

## Solution

Since $B$ is upper triangular, the characteristic polynomial is

$$\det(\lambda I - B) = (1 - \lambda)^3 = 0,$$

so $\lambda = 1$ is the only eigenvalue and $ma(1) = 3$.

The eigenspace is $E_1 = \mathrm{Null}(B - I)$. The matrix

$$B - I = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

has rank $1$, so by rank-nullity

$$mg(1) = \dim(E_1) = 3 - 1 = 2,$$

with basis

$$E_1 = \mathrm{span}\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \right\}.$$

Since $mg(1) = 2 < 3 = ma(1)$, $B$ does not have a basis of eigenvectors and is not diagonalizable.
