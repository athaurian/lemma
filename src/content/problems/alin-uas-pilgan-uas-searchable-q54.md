---
id: 'alin-uas-pilgan-uas-searchable-q54'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 54
question_label: "54"
points: 1
language: "id"
topics:
  - 'vector-spaces'
  - 'matrix-algebra'
difficulty: 1
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice:
  - 'True'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 17)'
rubric_files: []
has_diagram: false
---

## Problem

$A$ berordo $5 \times 5$ dan $\operatorname{rank}(A) = 4$, maka terdapat vektor di $R^5$ yang tidak berada di $\operatorname{Col}(A)$.

## Hint

The column space has dimension equal to the rank. Compare it with the dimension of $R^5$.

## Solution

$\operatorname{Col}(A)$ is a subspace of $R^5$ with dimension $\operatorname{rank}(A) = 4$. A $4$-dimensional subspace is a proper subset of the $5$-dimensional space $R^5$, so some vector of $R^5$ lies outside $\operatorname{Col}(A)$. The statement is **True**.
