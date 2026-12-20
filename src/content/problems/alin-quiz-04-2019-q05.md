---
id: "alin-quiz-04-2019-q05"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 5
question_label: "5"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ mempunyai inverse, jika $A$ dapat didiagonalkan oleh $P$, maka $A^{-1}$ dapat didiagonalkan oleh $P^{-1}$.

## Hint

Write $A = P D P^{-1}$ with $D$ diagonal and check which matrix conjugates $A^{-1}$ to a diagonal matrix.

## Solution

If $P$ diagonalizes $A$, then $A = P D P^{-1}$ with $D$ diagonal. Since $A$ is invertible, $D$ is invertible too, and

$$A^{-1} = P D^{-1} P^{-1}.$$

The matrix that conjugates $A^{-1}$ to a diagonal matrix is $P$, because

$$P^{-1} A^{-1} P = P^{-1} P D^{-1} P^{-1} P = D^{-1}.$$

With $P^{-1}$ instead we get

$$(P^{-1})^{-1} A^{-1} (P^{-1}) = P A^{-1} P^{-1} = P^{2} D^{-1} P^{-2},$$

which need not be diagonal. For example, with

$$P = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix},$$

we have $A = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}$ and $A^{-1} = \begin{bmatrix} 1 & -1/2 \\ 0 & 1/2 \end{bmatrix}$, so

$$P A^{-1} P^{-1} = \begin{bmatrix} 1 & -1 \\ 0 & 1/2 \end{bmatrix},$$

which is not diagonal. The statement is false.