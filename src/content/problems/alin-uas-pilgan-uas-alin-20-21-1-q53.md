---
id: "alin-uas-pilgan-uas-alin-20-21-1-q53"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 53
question_label: "53"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "False"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A\mathbf{x} = \mathbf{0}$ adalah SPL homogen over-determined, maka nulitas($A$) pasti bernilai positif.

## Hint

Over-determined only says there are more rows than columns. The columns can still be independent.

## Solution

Over-determined means $A$ is $m \times n$ with $m > n$. For the homogeneous system $A\mathbf{x} = \mathbf{0}$,

$$\operatorname{nulitas}(A) = n - \operatorname{rank}(A) \ge 0,$$

and it is $0$ exactly when the columns are linearly independent (full column rank $n$), which can certainly happen with more rows than columns. Example:

$$A = \begin{pmatrix} 1 \\ 0 \end{pmatrix} \ (2 \times 1), \qquad A\mathbf{x} = \mathbf{0} \iff x = 0,$$

so $\operatorname{nulitas}(A) = 0$. The nullity is not necessarily positive, so the statement is **False**.
