---
id: 'alin-uas-pilgan-uas-searchable-q07'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 7
question_label: "7"
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$|\mathbf{u} + \mathbf{v}| = |\mathbf{u} - \mathbf{v}|$ jika dan hanya jika $\langle \mathbf{u}, \mathbf{v} \rangle = 0$'
  - key: 'b'
    text: '$\operatorname{jarak}(\mathbf{u}, \mathbf{v}) = \operatorname{jarak}(\mathbf{u}, \mathbf{z}) + \operatorname{jarak}(\mathbf{z}, \mathbf{v})$'
  - key: 'c'
    text: 'Untuk setiap vektor $\mathbf{u}$ dan $\mathbf{v}$ di ruang hasil kali dalam $V$ dan $\alpha$ sudut antara $\mathbf{u}$ dan $\mathbf{v}$ berlaku: $-1 \le \cos \alpha \le 1$'
  - key: 'd'
    text: '$|\mathbf{u} + \mathbf{v}|^2 = |\mathbf{u}|^2 + |\mathbf{v}|^2$'
correct_choice:
  - 'd'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 3)'
rubric_files: []
audit_notes:
  - 'Option b is also not an identity in general (triangle inequality). d is the keyed answer.'
has_diagram: false
---

## Problem

Berikut ini pernyataan yang **salah** adalah...

## Hint

Expand $|\mathbf{u} + \mathbf{v}|^2$ using the inner product.

## Solution

Expanding the squared norm,

$$|\mathbf{u} + \mathbf{v}|^2 = |\mathbf{u}|^2 + 2\langle \mathbf{u}, \mathbf{v} \rangle + |\mathbf{v}|^2,$$

so option **d** is true only when $\langle \mathbf{u}, \mathbf{v} \rangle = 0$. Taking $\mathbf{u} = \mathbf{v} = (1,0)$ gives LHS $= 4$ and RHS $= 2$, so d is false in general.

- **a** is true: $|\mathbf{u} + \mathbf{v}|^2 - |\mathbf{u} - \mathbf{v}|^2 = 4\langle \mathbf{u}, \mathbf{v} \rangle$, so equal norms are equivalent to orthogonality.
- **c** is true by the Cauchy-Schwarz inequality.

Option **b** is the triangle inequality written as an equality, which also need not be true for an arbitrary $\mathbf{z}$. The keyed answer is **d**, the identity that is plainly missing the cross term.
