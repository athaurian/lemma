---
id: "alin-quiz-04-2019-q31"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 31
question_label: "31"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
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

Persamaan karakteristik $A$ adalah $(k-12)^2 (k+1)^3 = 0$, maka nulitas$(A) = 0$.

## Hint

The roots are $12$ and $-1$. Nullity counts the vectors with eigenvalue $0$.

## Solution

The statement is **True**. The roots of the characteristic equation are $12$ (multiplicity $2$) and $-1$ (multiplicity $3$), so the $5 \times 5$ matrix $A$ has these eigenvalues and $0$ is not among them. Hence $A$ is invertible and

$$\mathrm{nulitas}(A) = \dim \mathrm{Null}(A) = 5 - \operatorname{rank}(A) = 0.$$