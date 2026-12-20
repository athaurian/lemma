---
id: "alin-quiz-04-2019-q08"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 8
question_label: "8"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $k$ adalah nilai eigen dari $A$, maka $E_k = \mathrm{Null}(A-kI)$.

## Hint

Unfold the definitions of eigenspace and null space.

## Solution

By definition,

$$E_k = \{\mathbf{x} : A\mathbf{x} = k\mathbf{x}\} = \{\mathbf{x} : (A - kI)\mathbf{x} = \mathbf{0}\} = \mathrm{Null}(A - kI).$$

The eigenspace of $k$ is exactly the null space of $A - kI$. The statement is true.