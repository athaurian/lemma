---
id: "alin-uas-pilgan-uas-alin-20-21-1-q54"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 54
question_label: "54"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "True"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ berordo $5 \times 5$ dan $\operatorname{rank}(A) = 4$, maka terdapat vektor di $R^5$ yang tidak berada di $\operatorname{Col}(A)$.

## Hint

The column space of a rank-4 matrix is a 4-dimensional subspace of $R^5$.

## Solution

$\operatorname{Col}(A)$ is a subspace of $R^5$ of dimension $\operatorname{rank}(A) = 4$. A $4$-dimensional subspace is proper in $R^5$ (dimension $5$), so some vector of $R^5$ lies outside it: for instance any vector of $\operatorname{Col}(A)^\perp = \operatorname{Null}(A^T)$, which has dimension $5 - 4 = 1$ and consists of vectors orthogonal to every column of $A$. The statement is **True**.
