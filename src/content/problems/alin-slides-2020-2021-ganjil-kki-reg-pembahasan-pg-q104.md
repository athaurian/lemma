---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q104"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 44
question_label: "44"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 34)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected and highlighted."
---

## Problem

Persamaan karakteristik $A$ adalah $(\lambda - 1)(\lambda + 2)^{3}(\lambda + 1)(\lambda - 2)^{2} = 0$, maka $\operatorname{Coll}(A) = R^{7}$.

## Hint

A zero eigenvalue is exactly what makes a matrix singular.

## Solution

The characteristic polynomial has degree $1 + 3 + 1 + 2 = 7$, so $A$ is $7 \times 7$. Its roots $1, -2, -1, 2$ are all nonzero, so $0$ is not an eigenvalue and $\det(A) \neq 0$. An invertible $7 \times 7$ matrix has $\operatorname{Coll}(A) = R^{7}$. The statement is **True**.
