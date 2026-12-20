---
id: "alin-npc-lk-05-q22"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05-rhkd"
question_number: 5
question_label: "B5"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK5/LK05_RHKD_Rev01_Nov2025.pdf (pp. 5-6)"
rubric_files: []
has_diagram: false
---

## Problem

Misalkan $\boldsymbol{u} = \begin{bmatrix} u_{1} \\ \vdots \\ u_{n} \end{bmatrix}$ dan $\boldsymbol{v} = \begin{bmatrix} v_{1} \\ \vdots \\ v_{n} \end{bmatrix}$ adalah vektor di $\mathbb{R}^{n}$. Diberikan bobot positif $w_{1}, w_{2}, \ldots, w_{n}$. Kita dapat mendefinisikan hasil kali dalam berbobot (weighted inner product) sebagai:

$$\langle \boldsymbol{u}, \boldsymbol{v} \rangle_{w} = w_{1}u_{1}v_{1} + w_{2}u_{2}v_{2} + \cdots + w_{n}u_{n}v_{n}$$

Jawablah pertanyaan berikut:

a. Bagaimana hasil kali titik (dot product) biasa dapat dipandang sebagai kasus khusus dari hasil kali dalam berbobot?

b. Apa yang terjadi apabila salah satu atau beberapa bobot $w_{i}$ tidak bernilai positif (misalnya nol atau negatif)? Apakah definisi tersebut masih memenuhi aksioma hasil kali dalam? Jelaskan!

## Hint

For (a) choose the weights. For (b) test positivity with the standard basis vectors $e_{i}$, for which $\langle e_{i}, e_{i} \rangle_{w} = w_{i}$.

## Solution

**a.** Take $w_{i} = 1$ for every $i$. Then
$$\langle \boldsymbol{u}, \boldsymbol{v} \rangle_{w} = u_{1}v_{1} + u_{2}v_{2} + \cdots + u_{n}v_{n} = \boldsymbol{u} \cdot \boldsymbol{v}.$$
So the usual dot product is the weighted inner product with all weights equal to 1.

**b.** Let $e_{i}$ be the $i$-th standard basis vector. Then $\langle e_{i}, e_{i} \rangle_{w} = w_{i}$.

- If $w_{i} = 0$, then $\langle e_{i}, e_{i} \rangle_{w} = 0$ although $e_{i} \neq 0$. Positive definiteness fails, the form is only positive semidefinite.
- If $w_{i} < 0$, then $\langle e_{i}, e_{i} \rangle_{w} = w_{i} < 0$. Positivity fails, the form is indefinite.

In both cases symmetry and bilinearity still hold, but the positivity axiom fails, so the definition is **not** an inner product anymore. It is a symmetric bilinear form: a positive semidefinite one when all weights are nonnegative (with at least one zero), and an indefinite one when some weight is negative.
