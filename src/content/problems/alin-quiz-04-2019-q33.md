---
id: "alin-quiz-04-2019-q33"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 33
question_label: "33"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 14)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ similar $B$ dan $B$ similar $C$, maka $A$ similar $C$.

## Hint

Compose the similarity transformations.

## Solution

The statement is **True**. Similarity gives invertible matrices $P$ and $Q$ with

$$A = P^{-1} B P, \qquad B = Q^{-1} C Q.$$

Substituting gives

$$A = P^{-1} Q^{-1} C Q P = (Q P)^{-1} C (Q P),$$

and $Q P$ is invertible, so $A$ is similar to $C$. Similarity is transitive.