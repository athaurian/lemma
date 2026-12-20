---
id: 'alin-uas-pilgan-uas-searchable-q42'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 42
question_label: "42"
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$3$'
  - key: 'b'
    text: '$10$'
  - key: 'c'
    text: '$\sqrt{6}$'
  - key: 'd'
    text: '$\sqrt{10}$'
correct_choice:
  - 'a'
verification: 'computed-verified'
verification_script: 'pipeline/verify/alin-uas-pilgan-uas-searchable-q42.py'
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 13)'
rubric_files: []
has_diagram: false
---

## Problem

Suku banyak $\mathbf{a} = a_0 + a_1x + a_2x^2 + a_3x^3$ di $P^3$ memiliki fungsi hasil kali dalam sebagai berikut: $\langle \mathbf{a}, \mathbf{b} \rangle = a_0b_0 + a_1b_1 + 2a_2b_2 + a_3b_3$. Maka panjang $p(x) = 2x^2 + 1$ adalah...

## Hint

Compute $\langle p, p \rangle$ with the weighted inner product, then take the square root.

## Solution

Write $p(x) = 1 + 0x + 2x^2 + 0x^3$, so $(a_0,a_1,a_2,a_3) = (1,0,2,0)$. Then

$$|p|^2 = \langle p, p \rangle = 1^2 + 0^2 + 2\cdot 2^2 + 0^2 = 1 + 8 = 9, \qquad |p| = 3.$$

The answer is **a**.
