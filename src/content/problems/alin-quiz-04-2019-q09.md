---
id: "alin-quiz-04-2019-q09"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 9
question_label: "9"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ mempunyai inverse, maka $A$ dapat didiagonalkan.

## Hint

Invertibility constrains the determinant, not the number of independent eigenvectors.

## Solution

The statement is **False**. For

$$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \qquad \det(A) = 1 \neq 0,$$

$A$ is invertible. Its only eigenvalue is $1$, and

$$E_1 = \mathrm{Null}(A - I) = \mathrm{span}\left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix} \right\}$$

has dimension $1 < 2$. So $A$ is not diagonalizable. Invertibility does not imply diagonalizability.