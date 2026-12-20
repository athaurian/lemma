---
id: 'alin-uas-pilgan-uas-searchable-q49'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 49
question_label: "49"
points: 1
language: "id"
topics:
  - 'linear-transformations'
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
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 16)'
rubric_files: []
has_diagram: false
---

## Problem

Komposisi dua transformasi linear tidak komutatif, tetapi asosiatif.

## Hint

Associativity holds for all function composition. Commutativity fails already for simple matrices.

## Solution

Composition of linear maps is associative,

$$(T_1 \circ T_2) \circ T_3 = T_1 \circ (T_2 \circ T_3),$$

because both sides send $\mathbf{x}$ to $T_1(T_2(T_3(\mathbf{x})))$.

It is not commutative in general: with $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$,

$$AB = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \qquad BA = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix},$$

so $AB \neq BA$. The statement is **True** (not commutative in general, but associative).
