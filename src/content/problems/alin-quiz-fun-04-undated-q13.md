---
id: "alin-quiz-fun-04-undated-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 13
question_label: "Unlabeled"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (pp. 21-24)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (pp. 21-24)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The problem is unnumbered in the source and follows problem 12, so it is assigned number 13 by document order. question_label records that no label is printed."
  - "The matrix and the computation are embedded images on the pages, read from 150 dpi renders and re-checked with SymPy."
  - "The cover prints 31 Mei 2021 but no academic year or term, so both are Unknown."
---

## Problem

Matriks berikut dapat didiagonalkan.

$$A = \begin{bmatrix} -1 & 4 & -2 \\ -3 & 4 & 0 \\ -3 & 1 & 3 \end{bmatrix}$$

## Hint

Find the eigenvalues first. Three distinct eigenvalues in a $3 \times 3$ matrix already guarantee diagonalizability.

## Solution

**Eigenvalues.** Expand the characteristic determinant:

$$\det(\lambda I - A) = \begin{vmatrix} \lambda+1 & -4 & 2 \\ 3 & \lambda-4 & 0 \\ 3 & -1 & \lambda-3 \end{vmatrix} = \lambda^3 - 6\lambda^2 + 11\lambda - 6 = (\lambda-1)(\lambda-2)(\lambda-3).$$

So the eigenvalues are $\lambda_1 = 1$, $\lambda_2 = 2$, $\lambda_3 = 3$, all distinct. A $3 \times 3$ matrix with three distinct eigenvalues is diagonalizable.

**Eigenvectors.** Solving $(\lambda I - A)x = 0$ for each eigenvalue:

- $\lambda = 1$: $\begin{bmatrix} 2 & -4 & 2 \\ 3 & -3 & 0 \\ 3 & -1 & -2 \end{bmatrix} x = 0$ gives $x_1 = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$.
- $\lambda = 2$: $\begin{bmatrix} 3 & -4 & 2 \\ 3 & -2 & 0 \\ 3 & -1 & -1 \end{bmatrix} x = 0$ gives $x_2 = \begin{pmatrix} 2 \\ 3 \\ 3 \end{pmatrix}$.
- $\lambda = 3$: $\begin{bmatrix} 4 & -4 & 2 \\ 3 & -1 & 0 \\ 3 & -1 & 0 \end{bmatrix} x = 0$ gives $x_3 = \begin{pmatrix} 1 \\ 3 \\ 4 \end{pmatrix}$.

**Conclusion.** With

$$P = \begin{bmatrix} 1 & 2 & 1 \\ 1 & 3 & 3 \\ 1 & 3 & 4 \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} 3 & -5 & 3 \\ -1 & 3 & -2 \\ 0 & -1 & 1 \end{bmatrix},$$

we get

$$P^{-1}AP = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix} = D$$

(checked with SymPy). Hence $A$ is diagonalizable.

## Rubric Notes

Official discussion (transcribed, math in KaTeX). The source prints the statement "Matriks berikut dapat didiagonalkan" with the matrix above and then the following steps.

1. Cari Nilai Eigen:

$$\begin{vmatrix} \lambda+1 & -4 & 2 \\ 3 & \lambda-4 & 0 \\ 3 & -1 & \lambda-3 \end{vmatrix} = 0$$

$$(\lambda+1)(\lambda-4)(\lambda-3) - 6 - [6(\lambda-4) + (-12)(\lambda-3)] = 0$$

$$\lambda^3 - 6\lambda^2 + 5\lambda + 12 - 6 - (6\lambda - 24 - 12\lambda + 36) = 0$$

$$\lambda^3 - 6\lambda^2 + 11\lambda - 6 = 0$$

$$(\lambda-1)(\lambda^2 - 5\lambda + 6) = 0 \qquad (\lambda-1)(\lambda-2)(\lambda-3) = 0$$

$$\lambda_1 = 1, \lambda_2 = 2, \lambda_3 = 3$$

2. Cari Vektor Eigen:

$$x_1 = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}, \qquad x_2 = \begin{pmatrix} 2 \\ 3 \\ 3 \end{pmatrix}, \qquad x_3 = \begin{pmatrix} 1 \\ 3 \\ 4 \end{pmatrix}, \qquad P = \begin{pmatrix} 1 & 2 & 1 \\ 1 & 3 & 3 \\ 1 & 3 & 4 \end{pmatrix}.$$

Final check printed in the source:

$$P^{-1}AP = \begin{pmatrix} 3 & -5 & 3 \\ -1 & 3 & -2 \\ 0 & -1 & 1 \end{pmatrix} \begin{pmatrix} -1 & 4 & -2 \\ -3 & 4 & 0 \\ -3 & 1 & 3 \end{pmatrix} \begin{pmatrix} 1 & 2 & 1 \\ 1 & 3 & 3 \\ 1 & 3 & 4 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}.$$
