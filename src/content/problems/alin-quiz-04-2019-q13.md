---
id: "alin-quiz-04-2019-q13"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 13
question_label: "13"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

$k$ adalah nilai eigen dari $A$ jika dan hanya jika SPL $(A - kI)\mathbf{x} = 0$ mempunyai solusi tidak trivial.

## Hint

A homogeneous system has a nontrivial solution exactly when its coefficient matrix is singular.

## Solution

The statement is **True**. The following are equivalent:

- $k$ is an eigenvalue of $A$, that is, $A\mathbf{x} = k\mathbf{x}$ for a vector $\mathbf{x} \neq \mathbf{0}$.
- $(A - kI)\mathbf{x} = \mathbf{0}$ for a vector $\mathbf{x} \neq \mathbf{0}$, that is, the SPL has a nontrivial solution.
- The matrix $A - kI$ is singular, that is, $\det(A - kI) = 0$.