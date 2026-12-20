---
id: "alin-uas-pilgan-uas-alin-20-21-1-q07"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 7
question_label: "7"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$|\mathbf{u} + \mathbf{v}| = |\mathbf{u} - \mathbf{v}|$ jika dan hanya jika $\langle \mathbf{u}, \mathbf{v} \rangle = 0$'
  - key: "b"
    text: '$\text{jarak}(\mathbf{u}, \mathbf{v}) = \text{jarak}(\mathbf{u}, \mathbf{z}) + \text{jarak}(\mathbf{z}, \mathbf{v})$'
  - key: "c"
    text: 'Untuk setiap vektor $\mathbf{u}$ dan $\mathbf{v}$ di ruang hasil kali dalam $V$ dan $\alpha$ sudut antara $\mathbf{u}$ dan $\mathbf{v}$ berlaku: $-1 \le \cos \alpha \le 1$'
  - key: "d"
    text: '$|\mathbf{u} + \mathbf{v}|^2 = |\mathbf{u}|^2 + |\mathbf{v}|^2$'
correct_choice:
  - "d"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Both b and d are false in general. D is recorded as the answer.'
---

## Problem

Berikut ini pernyataan yang **salah** adalah...

## Hint

Expand the squared norms. Compare with the identities you know for $\langle \mathbf{u}, \mathbf{v} \rangle$ and for the triangle inequality.

## Solution

- **a** is true: $|\mathbf{u} + \mathbf{v}|^2 - |\mathbf{u} - \mathbf{v}|^2 = 4\langle \mathbf{u}, \mathbf{v} \rangle$, so the two norms are equal exactly when $\langle \mathbf{u}, \mathbf{v} \rangle = 0$.
- **c** is true by the Cauchy-Schwarz inequality, $-|\mathbf{u}||\mathbf{v}| \le \langle \mathbf{u}, \mathbf{v} \rangle \le |\mathbf{u}||\mathbf{v}|$.
- **d** is false in general: the correct expansion is $|\mathbf{u} + \mathbf{v}|^2 = |\mathbf{u}|^2 + |\mathbf{v}|^2 + 2\langle \mathbf{u}, \mathbf{v} \rangle$, so the printed identity holds only when $\mathbf{u} \perp \mathbf{v}$. For $\mathbf{u} = \mathbf{v} = (1, 0)$: $|(2,0)|^2 = 4$ but $1 + 1 = 2$.
- **b** is also not an identity in general: it is equality in the triangle inequality and holds only when $\mathbf{z}$ lies on the segment between $\mathbf{u}$ and $\mathbf{v}$ (for $\mathbf{u} = (0,0)$, $\mathbf{v} = (1,1)$, $\mathbf{z} = (1,0)$: $\sqrt{2} \neq 1 + 1$).

Both b and d can be false. **d** is recorded as the answer because it is the classic missing cross-term trap.
