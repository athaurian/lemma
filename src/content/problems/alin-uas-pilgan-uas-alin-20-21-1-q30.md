---
id: "alin-uas-pilgan-uas-alin-20-21-1-q30"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 30
question_label: "30"
points: 1
language: "id"
topics:
  - "matrix-algebra"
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$D$ matriks diagonal berordo $n \times n$. $\operatorname{Rank}(D) = n - 2$. Maka terdapat entri 0 pada diagonal utama.

## Hint

For a diagonal matrix the rank is the number of nonzero diagonal entries.

## Solution

If $D = \operatorname{diag}(d_1, \dots, d_n)$, its columns are $d_i \mathbf{e}_i$, so

$$\operatorname{Rank}(D) = \#\{i : d_i \neq 0\}.$$

With $\operatorname{Rank}(D) = n - 2$, exactly two diagonal entries are zero (in particular, entries $0$ do occur on the main diagonal). The statement is **True**.
