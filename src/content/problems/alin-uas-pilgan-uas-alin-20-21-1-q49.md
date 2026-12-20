---
id: "alin-uas-pilgan-uas-alin-20-21-1-q49"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 49
question_label: "49"
points: 1
language: "id"
topics:
  - "linear-transformations"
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Komposisi dua transformasi linear tidak komutatif, tetapi asosiatif.

## Hint

Associativity is a rewriting identity. Non-commutativity needs a concrete pair of maps.

## Solution

Composition is associative: for maps $T_1, T_2, T_3$,

$$(T_1 \circ T_2) \circ T_3 = T_1 \circ (T_2 \circ T_3),$$

since both sides send $\mathbf{x}$ to $T_1(T_2(T_3(\mathbf{x})))$.

It is not commutative in general: in $R^2$, let $T_1$ be the reflection $(x,y) \mapsto (y,x)$ and $T_2$ the rotation $(x,y) \mapsto (-y,x)$. Then $T_1 \circ T_2$ and $T_2 \circ T_1$ differ (for instance on $(1,0)$: $T_1(T_2(1,0)) = T_1(0,1) = (1,0)$ but $T_2(T_1(1,0)) = T_2(0,1) = (-1,0)$).

Read as "not commutative in general", the statement is **True**.
