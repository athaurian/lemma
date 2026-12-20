---
id: "alin-quiz-04-2019-q16"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 16
question_label: "16"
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

$A$ dan $B$ similar, maka nilai-nilai eigen matriks $A$ sama dengan nilai-nilai eigen matriks $B$.

## Hint

Similar matrices have the same characteristic polynomial.

## Solution

If $B$ is similar to $A$, then $B = P^{-1} A P$ for an invertible matrix $P$, and

$$\det(B - tI) = \det(P^{-1}(A - tI)P) = \det(P^{-1})\det(A - tI)\det(P) = \det(A - tI).$$

The two matrices have the same characteristic polynomial, so they have the same eigenvalues with the same multiplicities. The statement is true.