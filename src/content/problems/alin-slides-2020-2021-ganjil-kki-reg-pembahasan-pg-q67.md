---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q67"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 7
question_label: "7"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: '$|\mathbf{u} + \mathbf{v}| = |\mathbf{u} - \mathbf{v}|$ jika dan hanya jika $\langle \mathbf{u}, \mathbf{v} \rangle = 0$'
  - key: "b"
    text: '$\operatorname{jarak}(\mathbf{u}, \mathbf{v}) = \operatorname{jarak}(\mathbf{u}, \mathbf{z}) + \operatorname{jarak}(\mathbf{z}, \mathbf{v})$'
  - key: "c"
    text: 'Untuk setiap vektor $\mathbf{u}$ dan $\mathbf{v}$ di ruang hasil kali dalam $V$ dan $\alpha$ sudut antara $\mathbf{u}$ dan $\mathbf{v}$ berlaku: $-1 \le \cos \alpha \le 1$'
  - key: "d"
    text: '$|\mathbf{u} + \mathbf{v}|^{2} = |\mathbf{u}|^{2} + |\mathbf{v}|^{2}$'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: b is selected and d is highlighted as the intended answer."
  - "The item is flawed: b (triangle equality) and d (Pythagoras) are both only conditionally true, and d is a true theorem when u and v are orthogonal."
---

## Problem

Berikut ini pernyataan yang **salah** adalah...

a. $|\mathbf{u} + \mathbf{v}| = |\mathbf{u} - \mathbf{v}|$ jika dan hanya jika $\langle \mathbf{u}, \mathbf{v} \rangle = 0$

b. $\operatorname{jarak}(\mathbf{u}, \mathbf{v}) = \operatorname{jarak}(\mathbf{u}, \mathbf{z}) + \operatorname{jarak}(\mathbf{z}, \mathbf{v})$

c. Untuk setiap vektor $\mathbf{u}$ dan $\mathbf{v}$ di ruang hasil kali dalam $V$ dan $\alpha$ sudut antara $\mathbf{u}$ dan $\mathbf{v}$ berlaku: $-1 \le \cos \alpha \le 1$

d. $|\mathbf{u} + \mathbf{v}|^{2} = |\mathbf{u}|^{2} + |\mathbf{v}|^{2}$

## Hint

Expand $|u + v|^{2}$ and $|u - v|^{2}$, and recall the triangle inequality.

## Solution

- a. is true: $|u + v|^{2} - |u - v|^{2} = 4\langle u, v \rangle$, so equal lengths are equivalent to $\langle u, v \rangle = 0$.
- c. is true by Cauchy-Schwarz, since $\cos \alpha = \frac{\langle u, v \rangle}{|u||v|}$ for nonzero $u, v$.
- d. is the intended answer: $|u + v|^{2} = |u|^{2} + |v|^{2} + 2\langle u, v \rangle$, so the identity needs $u \perp v$, for example $u = (1,0), v = (1,0)$ gives $4 \neq 2$.
- b. is also not true in general: the triangle inequality gives $\le$, with equality only when $z$ lies between $u$ and $v$, for example $u = 0, v = 1, z = 2$ in $R$ gives $1 \neq 3$.

The item has more than one defect. The source highlights **d** as the intended answer.
