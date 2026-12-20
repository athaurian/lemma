---
id: "alin-uas-jawab-pg-uas-1-q07"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 7
question_label: "7"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$|\\mathbf{u} + \\mathbf{v}| = |\\mathbf{u} - \\mathbf{v}|$ jika dan hanya jika $\\langle \\mathbf{u}, \\mathbf{v} \\rangle = 0$"
  - key: "b"
    text: "$\\operatorname{jarak}(\\mathbf{u}, \\mathbf{v}) = \\operatorname{jarak}(\\mathbf{u}, \\mathbf{z}) + \\operatorname{jarak}(\\mathbf{z}, \\mathbf{v})$"
  - key: "c"
    text: "Untuk setiap vektor $\\mathbf{u}$ dan $\\mathbf{v}$ di ruang hasil kali dalam $V$ dan $\\alpha$ sudut antara $\\mathbf{u}$ dan $\\mathbf{v}$ berlaku: $-1 \\le \\cos \\alpha \\le 1$"
  - key: "d"
    text: "$|\\mathbf{u} - \\mathbf{v}|^2 = |\\mathbf{u}|^2 + |\\mathbf{v}|^2$"
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 3)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 3)"
has_diagram: false
audit_notes:
  - "Statement b is also not true in general, since the triangle inequality is an inequality and equality holds only when z lies on the segment between u and v. The key marks d."
---

## Problem

Berikut ini pernyataan yang **salah** adalah...

a. $|\mathbf{u} + \mathbf{v}| = |\mathbf{u} - \mathbf{v}|$ jika dan hanya jika $\langle \mathbf{u}, \mathbf{v} \rangle = 0$

b. $\operatorname{jarak}(\mathbf{u}, \mathbf{v}) = \operatorname{jarak}(\mathbf{u}, \mathbf{z}) + \operatorname{jarak}(\mathbf{z}, \mathbf{v})$

c. Untuk setiap vektor $\mathbf{u}$ dan $\mathbf{v}$ di ruang hasil kali dalam $V$ dan $\alpha$ sudut antara $\mathbf{u}$ dan $\mathbf{v}$ berlaku: $-1 \le \cos \alpha \le 1$

d. $|\mathbf{u} - \mathbf{v}|^2 = |\mathbf{u}|^2 + |\mathbf{v}|^2$

## Hint

Expand the squared norm using the inner product: $|\mathbf{u} - \mathbf{v}|^2 = |\mathbf{u}|^2 + |\mathbf{v}|^2 - 2\langle \mathbf{u}, \mathbf{v} \rangle$.

## Solution

The answer is **d**, which is false in general:

$$|\mathbf{u} - \mathbf{v}|^2 = \langle \mathbf{u} - \mathbf{v}, \mathbf{u} - \mathbf{v} \rangle = |\mathbf{u}|^2 + |\mathbf{v}|^2 - 2\langle \mathbf{u}, \mathbf{v} \rangle.$$

The printed identity holds only when $\langle \mathbf{u}, \mathbf{v} \rangle = 0$. Statement a is the standard identity $|\mathbf{u} + \mathbf{v}|^2 - |\mathbf{u} - \mathbf{v}|^2 = 4\langle \mathbf{u}, \mathbf{v} \rangle$, and c is the Cauchy-Schwarz bound on $\cos \alpha$.

## Rubric Notes

Source markings: **d** is highlighted (the intended answer), the saved answer is b.
