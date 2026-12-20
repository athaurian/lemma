---
id: "alin-quiz-04-2019-q03"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 3
question_label: "3"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Vektor $0$ adalah satu-satunya vektor yang bukan vektor eigen tetapi berada di ruang eigen.

## Hint

Compare with the definition: an eigenvector is a nonzero vector $\mathbf{v}$ with $A\mathbf{v} = \lambda \mathbf{v}$.

## Solution

The eigenspace $E_\lambda = \mathrm{Null}(A - \lambda I)$ contains the zero vector and every eigenvector for $\lambda$. Any nonzero $\mathbf{v} \in E_\lambda$ satisfies $A\mathbf{v} = \lambda\mathbf{v}$, so it is an eigenvector. The zero vector lies in $E_\lambda$ but is not an eigenvector, because eigenvectors must be nonzero. Hence $0$ is the only vector of the eigenspace that is not an eigenvector. The statement is true.