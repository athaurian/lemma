---
id: "alin-quiz-04-2019-q18"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 18
question_label: "18"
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
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

$A_{n \times n}$ dapat didiagonalkan jika terdapat basis dari $R^n$ yang terdiri atas vektor-vektor eigen.

## Hint

Use the basis vectors as the columns of $P$.

## Solution

If $\{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ is a basis of $R^n$ consisting of eigenvectors with $A\mathbf{v}_i = \lambda_i \mathbf{v}_i$, let $P = [\mathbf{v}_1 \cdots \mathbf{v}_n]$. Then $P$ is invertible and $A P = P D$ with $D = \mathrm{diag}(\lambda_1, \dots, \lambda_n)$, so $P^{-1} A P = D$. Hence $A$ is diagonalizable. The condition is also necessary, since the columns of any diagonalizing matrix form such a basis. The statement is true.