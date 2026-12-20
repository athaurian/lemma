---
id: "alin-quiz-04-2019-q30"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 30
question_label: "30"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

Jika vektor $\mathbf{v}$ adalah vektor eigen matriks $A$, maka $k\mathbf{v}$ juga vektor eigen asalkan $k \neq 0$.

## Hint

Substitute $k\mathbf{v}$ into $A$.

## Solution

The statement is **True**. If $A\mathbf{v} = \lambda\mathbf{v}$ and $k \neq 0$, then

$$A(k\mathbf{v}) = k A\mathbf{v} = k \lambda \mathbf{v} = \lambda (k\mathbf{v}),$$

and $k\mathbf{v} \neq \mathbf{0}$. So $k\mathbf{v}$ is again an eigenvector, with the same eigenvalue $\lambda$.