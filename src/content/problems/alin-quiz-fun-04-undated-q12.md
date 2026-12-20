---
id: "alin-quiz-fun-04-undated-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 12
question_label: "12"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (pp. 17-20)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (pp. 17-20)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints the claim without a Benar/Salah verdict. The official discussion constructs an invertible P with P^-1AP = diag(1,2,2), so the claim is false."
  - "The matrix and the computation are embedded images on the pages, read from 150 dpi renders and re-checked with SymPy."
  - "The cover prints 31 Mei 2021 but no academic year or term. Both are Unknown."
---

## Problem

Matriks berikut ini tidak dapat didiagonalkan karena hanya memiliki dua nilai eigen berbeda, yaitu 1 dan 2

$$A = \begin{bmatrix} 0 & 0 & -2 \\ 1 & 2 & 1 \\ 1 & 0 & 3 \end{bmatrix}$$

## Hint

Having few distinct eigenvalues does not prevent diagonalizability. Compute the eigenspace dimension for the repeated eigenvalue.

## Solution

**Salah** (false). The characteristic polynomial is

$$\det(\lambda I - A) = \begin{vmatrix} \lambda & 0 & 2 \\ -1 & \lambda-2 & -1 \\ -1 & 0 & \lambda-3 \end{vmatrix} = (\lambda-2)\left(\lambda(\lambda-3)+2\right) = (\lambda-1)(\lambda-2)^2,$$

so the eigenvalues are $1$ and $2$, with $2$ of algebraic multiplicity $2$.

- For $\lambda = 1$: $(I - A)x = 0$ gives $x = s\begin{pmatrix} -2 \\ 1 \\ 1 \end{pmatrix}$.
- For $\lambda = 2$: $(2I - A)x = 0$ reduces to $x_1 + x_3 = 0$, so $x = s\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix} + t\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$.

The three eigenvectors are linearly independent, so

$$P = \begin{bmatrix} -2 & -1 & 0 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{bmatrix}$$

(checked with SymPy). Hence $A$ is diagonalizable even though it has only two distinct eigenvalues: the geometric multiplicity of $\lambda = 2$ equals its algebraic multiplicity.

## Rubric Notes

Official discussion (transcribed, math in KaTeX). No Benar/Salah verdict is printed.

Menentukan Persamaan karakteristik $\det(\lambda I - A) = 0$:

$$|\lambda I - A| = \left|\lambda \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} - \begin{bmatrix} 0 & 0 & -2 \\ 1 & 2 & 1 \\ 1 & 0 & 3 \end{bmatrix}\right| = \begin{vmatrix} \lambda & 0 & 2 \\ -1 & \lambda-2 & -1 \\ -1 & 0 & \lambda-3 \end{vmatrix} = 0$$

$$= (\lambda)(\lambda-2)(\lambda-3)+2(\lambda-2) = (\lambda-2)(\lambda(\lambda-3)+2) = 0$$

$$= (\lambda-2)(\lambda-2)(\lambda-1) = 0$$

Nilai-nilai eigen: 1 dan 2

Untuk Nilai Eigen 1: $[A \mid 0] = \begin{bmatrix} 1 & 0 & 2 & 0 \\ -1 & -1 & -1 & 0 \\ -1 & 0 & -2 & 0 \end{bmatrix} \sim \begin{bmatrix} 1 & 0 & 2 & 0 \\ 0 & -1 & 1 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$, sehingga $x = \begin{bmatrix} -2s \\ s \\ s \end{bmatrix} = s\begin{bmatrix} -2 \\ 1 \\ 1 \end{bmatrix}$.

Untuk Nilai Eigen 2: $[A \mid 0] = \begin{bmatrix} 2 & 0 & 2 & 0 \\ -1 & 0 & -1 & 0 \\ -1 & 0 & -1 & 0 \end{bmatrix} \sim \begin{bmatrix} 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.

Maka diperoleh matriks $P$ yang mendiagonalkan matriks $A$:

$$P = \begin{bmatrix} -2 & -1 & 0 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{bmatrix}.$$
