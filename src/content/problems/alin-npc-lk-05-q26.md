---
id: "alin-npc-lk-05-q26"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05-rhkd"
question_number: 9
question_label: "C3"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\|\boldsymbol{u} + \boldsymbol{v}\| = \|\boldsymbol{u} - \boldsymbol{v}\|$ jika dan hanya jika $\langle \boldsymbol{u}, \boldsymbol{v} \rangle = 0$'
  - key: "b"
    text: '$d(\boldsymbol{u}, \boldsymbol{v}) = d(\boldsymbol{u}, \boldsymbol{z}) + d(\boldsymbol{z}, \boldsymbol{v})$, dengan $d$ adalah distance (jarak)'
  - key: "c"
    text: 'Untuk setiap vektor $\boldsymbol{u}$ dan $\boldsymbol{v}$ di ruang hasil kali dalam $V$ dan $\theta$ sudut antara $\boldsymbol{u}$ dan $\boldsymbol{v}$ berlaku: $-1 \le \cos\theta \le 1$'
  - key: "d"
    text: '$\|\boldsymbol{u} + \boldsymbol{v}\|^{2} = \|\boldsymbol{u}\|^{2} + \|\boldsymbol{v}\|^{2}$'
correct_choice:
  - "b"
  - "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK5/LK05_RHKD_Rev01_Nov2025.pdf (p. 7)"
rubric_files: []
has_diagram: false
audit_notes:
  - 'The item asks for one false statement, but both (b) and (d) are false as printed: (b) is the triangle inequality, which is $\le$ in general, and (d) is Pythagoras, which needs $\boldsymbol{u} \perp \boldsymbol{v}$. Both are recorded as answers.'
---

## Problem

Berikut ini pernyataan yang salah adalah:

a. $\|\boldsymbol{u} + \boldsymbol{v}\| = \|\boldsymbol{u} - \boldsymbol{v}\|$ jika dan hanya jika $\langle \boldsymbol{u}, \boldsymbol{v} \rangle = 0$

b. $d(\boldsymbol{u}, \boldsymbol{v}) = d(\boldsymbol{u}, \boldsymbol{z}) + d(\boldsymbol{z}, \boldsymbol{v})$, dengan d adalah distance (jarak)

c. Untuk setiap vektor $u$ dan $v$ di ruang hasil kali dalam $V$ dan $\theta$ sudut antara $u$ dan $v$ berlaku: $-1 \le \cos\theta \le 1$

d. $\|\boldsymbol{u} + \boldsymbol{v}\|^{2} = \|\boldsymbol{u}\|^{2} + \|\boldsymbol{v}\|^{2}$

Alasan/penjelasan:

## Hint

Expand $\|\boldsymbol{u} + \boldsymbol{v}\|^{2}$ and $\|\boldsymbol{u} - \boldsymbol{v}\|^{2}$ in terms of inner products, and test each identity with a concrete pair of vectors.

## Solution

- **a. True.** $\|\boldsymbol{u} + \boldsymbol{v}\|^{2} - \|\boldsymbol{u} - \boldsymbol{v}\|^{2} = 4\langle \boldsymbol{u}, \boldsymbol{v} \rangle$, so the two norms are equal exactly when $\langle \boldsymbol{u}, \boldsymbol{v} \rangle = 0$.
- **b. False as stated.** The distance satisfies the triangle inequality $d(\boldsymbol{u}, \boldsymbol{v}) \le d(\boldsymbol{u}, \boldsymbol{z}) + d(\boldsymbol{z}, \boldsymbol{v})$, not equality for every $\boldsymbol{z}$. Example: $\boldsymbol{u} = 0$, $\boldsymbol{v} = (2,0)$, $\boldsymbol{z} = (10,0)$ give $2 \neq 10 + 8$.
- **c. True.** This is the Cauchy-Schwarz inequality $|\langle \boldsymbol{u}, \boldsymbol{v} \rangle| \le \|\boldsymbol{u}\|\,\|\boldsymbol{v}\|$ divided by $\|\boldsymbol{u}\|\,\|\boldsymbol{v}\|$, which gives $|\cos\theta| \le 1$.
- **d. False as stated.** In general $\|\boldsymbol{u} + \boldsymbol{v}\|^{2} = \|\boldsymbol{u}\|^{2} + 2\langle \boldsymbol{u}, \boldsymbol{v} \rangle + \|\boldsymbol{v}\|^{2}$. The printed identity is Pythagoras, which holds only when $\boldsymbol{u} \perp \boldsymbol{v}$. Example: $\boldsymbol{u} = \boldsymbol{v} = (1,0)$ give $4 \neq 2$.

The item expects one answer, but both **b** and **d** are false as printed.
