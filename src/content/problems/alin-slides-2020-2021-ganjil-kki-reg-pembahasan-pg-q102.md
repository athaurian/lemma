---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q102"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 42
question_label: "42"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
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
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: a is selected and highlighted."
  - "The weights differ from the English version of this item: here the 2 multiplies a2b2, so the length is 3, not sqrt(10)."
---

## Problem

Suku banyak $a = a_{0} + a_{1}x + a_{2}x^{2} + a_{3}x^{3}$ di $P^{3}$ memiliki fungsi hasil kali dalam sebagai berikut:

$\langle a, b \rangle = a_{0}b_{0} + a_{1}b_{1} + 2a_{2}b_{2} + a_{3}b_{3}$

Maka panjang $p(x) = 2x^{2} + 1$ adalah...

a. 3

b. 10

c. $\sqrt{6}$

d. $\sqrt{10}$

## Hint

Write $p$ as a coefficient vector and compute $\langle p, p \rangle$ with the given weighted inner product.

## Solution

The polynomial $p(x) = 1 + 0x + 2x^{2} + 0x^{3}$ has coefficient vector $(1, 0, 2, 0)$. Then

$$\langle p, p \rangle = (1)(1) + (0)(0) + 2(2)(2) + (0)(0) = 1 + 8 = 9,$$

so the length is $\sqrt{9} = 3$. The answer is **a**.
