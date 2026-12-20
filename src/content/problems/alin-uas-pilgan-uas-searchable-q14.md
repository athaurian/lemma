---
id: 'alin-uas-pilgan-uas-searchable-q14'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 14
question_label: "14"
points: 1
language: "id"
topics:
  - 'linear-transformations'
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
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 5)'
rubric_files: []
has_diagram: false
---

## Problem

$A$ isomorfis dengan $B$, $B$ isomorfis dengan $D$, maka $A$ isomorfis dengan $D$.

## Hint

Isomorphism is an equivalence relation: check transitivity.

## Solution

Isomorphism between vector spaces is an equivalence relation. If $f$ is an isomorphism from $A$ to $B$ and $g$ is an isomorphism from $B$ to $D$, then $g \circ f$ is an isomorphism from $A$ to $D$ with inverse $f^{-1} \circ g^{-1}$. Therefore $A \cong B$ and $B \cong D$ imply $A \cong D$, and the statement is **True**.
