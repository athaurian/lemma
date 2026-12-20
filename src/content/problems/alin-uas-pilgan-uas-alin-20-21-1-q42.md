---
id: "alin-uas-pilgan-uas-alin-20-21-1-q42"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 42
question_label: "42"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '3'
  - key: "b"
    text: '10'
  - key: "c"
    text: '$\sqrt{6}$'
  - key: "d"
    text: '$\sqrt{10}$'
correct_choice:
  - "a"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-pilgan-uas-alin-20-21-1-q42.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suku banyak $\mathbf{a} = a_0 + a_1x + a_2x^2 + a_3x^3$ di $P^3$ memiliki fungsi hasil kali dalam sebagai berikut:
$$\langle \mathbf{a}, \mathbf{b} \rangle = a_0b_0 + a_1b_1 + 2a_2b_2 + a_3b_3$$
Maka panjang $p(x) = 2x^2 + 1$ adalah...

## Hint

The length is $\sqrt{\langle p, p \rangle}$. Read the coefficients of $p$ in the order $1, x, x^2, x^3$.

## Solution

For $p(x) = 2x^2 + 1$: $a_0 = 1$, $a_1 = 0$, $a_2 = 2$, $a_3 = 0$. Then

$$\|p\|^2 = \langle p, p \rangle = 1^2 + 0^2 + 2\cdot 2^2 + 0^2 = 1 + 8 = 9,$$

so $\|p\| = \sqrt{9} = 3$.

The answer is **a**.
