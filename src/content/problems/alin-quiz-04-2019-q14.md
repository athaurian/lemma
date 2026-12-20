---
id: "alin-quiz-04-2019-q14"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 14
question_label: "14"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ adalah matriks $n \times n$ yang tidak mempunyai inverse, maka hasil kali semua nilai eigen matriks $A$ adalah $0$.

## Hint

The determinant equals the product of the eigenvalues with multiplicity.

## Solution

The statement is **True**. If $A$ has no inverse, then $\det(A) = 0$. The determinant is the product of all eigenvalues counted with algebraic multiplicity,

$$\det(A) = \lambda_1 \lambda_2 \cdots \lambda_n,$$

so the product equals $0$ (indeed $0$ is an eigenvalue). 