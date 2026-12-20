---
id: "alin-quiz-04-2019-q20"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 20
question_label: "20"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 9)"
rubric_files: []
has_diagram: false
---

## Problem

SPL $(cI-A)\mathbf{x} = 0$ mempunyai solusi trivial, maka $c$ adalah nilai eigen dari $A$.

## Hint

Every homogeneous system has the trivial solution. Ask whether other solutions exist.

## Solution

The statement is **False**. A homogeneous system always has the trivial solution $\mathbf{x} = \mathbf{0}$, so that fact alone says nothing about $c$. If the system has only the trivial solution, then $cI - A$ is invertible and $c$ is not an eigenvalue of $A$. The scalar $c$ is an eigenvalue exactly when the system has a nontrivial solution as well.