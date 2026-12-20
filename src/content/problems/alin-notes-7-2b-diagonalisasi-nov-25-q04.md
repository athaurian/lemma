---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 4
question_label: "Apakah A dapat didiagonalkan?"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-7-2b-diagonalisasi-nov-25-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.2b Diagonalisasi Nov 25.pdf (p. 8)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints 'Nilai eigen: 5 dan 3', but its characteristic polynomial (lambda-5)^2(lambda+3)^2 gives the eigenvalues 5 and -3."
---

## Problem

Apakah $A$ dapat didiagonalkan?

$$A = \begin{bmatrix} 5 & 0 & 0 & 0 \\ 0 & 5 & 0 & 0 \\ 1 & 4 & -3 & 0 \\ -1 & -2 & 0 & -3 \end{bmatrix}$$

## Hint

$A$ is block triangular, so its eigenvalues are the diagonal entries. For each one, compute the eigenspace dimension and compare it with the algebraic multiplicity.

## Solution

Since $A$ is block triangular with diagonal blocks $\begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix}$ and $\begin{bmatrix} -3 & 0 \\ 0 & -3 \end{bmatrix}$, the characteristic polynomial is

$$\det(\lambda I - A) = (\lambda - 5)^2 (\lambda + 3)^2 = 0.$$

The eigenvalues are $5$ and $-3$, each with algebraic multiplicity $2$.

For $\lambda = 5$:

$$A - 5I = \begin{bmatrix} 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 1 & 4 & -8 & 0 \\ -1 & -2 & 0 & -8 \end{bmatrix}.$$

The last two rows are independent, so the rank is $2$ and $mg(5) = 4 - 2 = 2$, with basis

$$E_5 = \mathrm{span}\left\{ \begin{bmatrix} -8 \\ 4 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} -16 \\ 4 \\ 0 \\ 1 \end{bmatrix} \right\}.$$

For $\lambda = -3$:

$$A + 3I = \begin{bmatrix} 8 & 0 & 0 & 0 \\ 0 & 8 & 0 & 0 \\ 1 & 4 & 0 & 0 \\ -1 & -2 & 0 & 0 \end{bmatrix}.$$

The first two rows are independent and the last two are combinations of them, so the rank is $2$ and $mg(-3) = 4 - 2 = 2$, with basis

$$E_{-3} = \mathrm{span}\left\{ \begin{bmatrix} 0 \\ 0 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 0 \\ 1 \end{bmatrix} \right\}.$$

Since $mg(\lambda) = ma(\lambda)$ for both eigenvalues, $A$ is diagonalizable. For example $A = PDP^{-1}$ with

$$D = \begin{bmatrix} 5 & 0 & 0 & 0 \\ 0 & 5 & 0 & 0 \\ 0 & 0 & -3 & 0 \\ 0 & 0 & 0 & -3 \end{bmatrix}, \qquad P = \begin{bmatrix} -8 & -16 & 0 & 0 \\ 4 & 4 & 0 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \end{bmatrix}.$$
