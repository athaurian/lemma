---
id: 'alin-uas-pilgan-uas-searchable-q30'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 30
question_label: "30"
points: 1
language: "id"
topics:
  - 'matrix-algebra'
  - 'vector-spaces'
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
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 10)'
rubric_files: []
has_diagram: false
---

## Problem

$D$ matriks diagonal berordo $n \times n$, $\operatorname{Rank}(D) = n - 2$. Maka terdapat entri $0$ pada diagonal utama.

## Hint

The rank of a diagonal matrix equals the number of nonzero diagonal entries.

## Solution

The columns of a diagonal matrix $D$ are $d_{ii}\mathbf{e}_i$. The nonzero columns are linearly independent and each zero diagonal entry removes one column from the span, so

$$\operatorname{Rank}(D) = \#\{i : d_{ii} \neq 0\}.$$

With $\operatorname{Rank}(D) = n - 2$, exactly two diagonal entries are zero. The statement is **True**.
