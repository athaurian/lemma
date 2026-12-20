---
id: "alin-quiz-04-2019-q11"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 11
question_label: "11"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $\det(A) = 1$, maka tidak mempunyai nilai eigen $0$.

## Hint

The determinant is the product of the eigenvalues.

## Solution

The statement is **True**. The eigenvalues $\lambda_1, \dots, \lambda_n$ (over $\mathbb{C}$, counted with multiplicity) satisfy

$$\det(A) = \lambda_1 \lambda_2 \cdots \lambda_n = 1.$$

If $0$ were an eigenvalue, the product would be $0$, a contradiction. Equivalently, $\det(A) = 1 \neq 0$ means $A$ is invertible, so $A\mathbf{x} = 0$ has only the solution $\mathbf{x} = \mathbf{0}$ and $0$ is not an eigenvalue.