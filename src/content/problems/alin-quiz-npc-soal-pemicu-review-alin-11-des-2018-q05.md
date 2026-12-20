---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q05"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 5
question_label: "5"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
  - "The source writes P³ with a superscript, read as polynomials of degree at most 3 since 2 + x³ is requested."
---

## Problem

Berikan contoh dua fungsi hasil kali dalam di $P^3$. Berdasarkan salah satu hasil kali dalam, tentukan panjang $2 + x^3$.

## Hint

Any positive definite bilinear form is an inner product: an integral of a product, or the dot product of coefficient vectors, both work. The length of $p$ is $\sqrt{\langle p, p \rangle}$.

## Solution

Write $P^3$ for the polynomials of degree at most 3. Two inner products on $P^3$ are:

1. The integral inner product: $\langle p, q \rangle_1 = \int_0^1 p(x)q(x)\,dx$
2. The coefficient inner product: for $p = a_0 + a_1x + a_2x^2 + a_3x^3$ and $q = b_0 + b_1x + b_2x^2 + b_3x^3$,

$$\langle p, q \rangle_2 = a_0b_0 + a_1b_1 + a_2b_2 + a_3b_3.$$

Both are symmetric and bilinear, and both are positive definite: the integral $\int_0^1 p(x)^2\,dx$ vanishes only when $p = 0$, and $\langle \cdot, \cdot \rangle_2$ is just the dot product of coefficient vectors.

Using $\langle \cdot, \cdot \rangle_1$ with $p(x) = 2 + x^3$:

$$\| p \|_1^2 = \int_0^1 (2 + x^3)^2\,dx = \int_0^1 \left(4 + 4x^3 + x^6\right)dx = 4 + 1 + \frac{1}{7} = \frac{36}{7},$$

so

$$\| 2 + x^3 \|_1 = \frac{6}{\sqrt{7}} = \frac{6\sqrt{7}}{7}.$$

For comparison, $\| 2 + x^3 \|_2 = \sqrt{2^2 + 0^2 + 0^2 + 1^2} = \sqrt{5}$, which shows that the length depends on the chosen inner product.