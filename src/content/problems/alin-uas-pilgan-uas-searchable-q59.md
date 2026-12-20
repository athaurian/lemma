---
id: 'alin-uas-pilgan-uas-searchable-q59'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 59
question_label: "59"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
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
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 19)'
rubric_files: []
has_diagram: false
---

## Problem

$\lambda_1$ dan $\lambda_2$ merupakan dua nilai eigen berbeda dari $A$, $\mathbf{u}$ dan $\mathbf{v}$ bersesuaian dengan masing-masing nilai eigen, maka $\mathbf{u}$ dan $\mathbf{v}$ merupakan vektor-vektor eigen yang bebas linear.

## Hint

Assume $\mathbf{u} = c\mathbf{v}$ and compare the effect of $A$ on both sides.

## Solution

Suppose $c_1\mathbf{u} + c_2\mathbf{v} = \mathbf{0}$. Applying $A$,

$$c_1\lambda_1\mathbf{u} + c_2\lambda_2\mathbf{v} = \mathbf{0}.$$

Subtracting $\lambda_1$ times the first relation gives $c_2(\lambda_2 - \lambda_1)\mathbf{v} = \mathbf{0}$. Since $\mathbf{v} \neq \mathbf{0}$ and $\lambda_2 \neq \lambda_1$, $c_2 = 0$, and then $c_1\mathbf{u} = \mathbf{0}$ gives $c_1 = 0$. The eigenvectors are linearly independent. The statement is **True**.
