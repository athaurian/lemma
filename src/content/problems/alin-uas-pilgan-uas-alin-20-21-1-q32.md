---
id: "alin-uas-pilgan-uas-alin-20-21-1-q32"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 32
question_label: "32"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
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

Vektor $\mathbf{u}$ ortogonal dengan $\mathbf{a}$ dan $\mathbf{b}$, maka $\mathbf{u}$ ortogonal dengan $k\mathbf{a} + \mathbf{b}$.

## Hint

Use bilinearity of the inner product.

## Solution

By bilinearity,

$$\langle \mathbf{u}, k\mathbf{a} + \mathbf{b} \rangle = k\langle \mathbf{u}, \mathbf{a} \rangle + \langle \mathbf{u}, \mathbf{b} \rangle = k \cdot 0 + 0 = 0,$$

so $\mathbf{u}$ is orthogonal to $k\mathbf{a} + \mathbf{b}$ for every scalar $k$. The statement is **True**.
