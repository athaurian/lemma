---
id: 'alin-uas-pilgan-uas-searchable-q32'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 32
question_label: "32"
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
  - 'vectors-in-plane-and-space'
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

Vektor $\mathbf{u}$ ortogonal dengan $\mathbf{a}$ dan $\mathbf{b}$, maka $\mathbf{u}$ ortogonal dengan $k\mathbf{a} + \mathbf{b}$.

## Hint

Use bilinearity of the inner product.

## Solution

If $\langle \mathbf{u}, \mathbf{a} \rangle = \langle \mathbf{u}, \mathbf{b} \rangle = 0$, then by linearity in the second argument

$$\langle \mathbf{u}, k\mathbf{a} + \mathbf{b} \rangle = k\langle \mathbf{u}, \mathbf{a} \rangle + \langle \mathbf{u}, \mathbf{b} \rangle = k\cdot 0 + 0 = 0.$$

The statement is **True**.
