---
id: "alin-quiz-04-2019-q34"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 34
question_label: "34"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 15)"
rubric_files: []
has_diagram: false
---

## Problem

Nilai eigen matriks segitiga sama dengan elemen-elemen diagonal utamanya.

## Hint

Expand $\det(T - \lambda I)$ for a triangular matrix.

## Solution

The statement is **True**. If $T$ is triangular, then $T - \lambda I$ is triangular too, and the determinant of a triangular matrix is the product of its diagonal entries:

$$\det(T - \lambda I) = (t_{11} - \lambda)(t_{22} - \lambda)\cdots(t_{nn} - \lambda).$$

The roots are exactly $t_{11}, \dots, t_{nn}$, the diagonal entries of $T$.