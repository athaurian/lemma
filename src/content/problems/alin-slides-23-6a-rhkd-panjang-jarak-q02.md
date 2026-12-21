---
id: "alin-slides-23-6a-rhkd-panjang-jarak-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - RHKD Panjang Jarak (23_6a)"
paper_slug: "alin-slides-23-6a-rhkd-panjang-jarak"
question_number: 2
question_label: "Sifat-sifat dot product di Rn"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/23_6a RHKD Panjang Jarak .pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide discussion questions from the RHKD Panjang Jarak deck. Handwritten answers on the slide are yes for all four, with the labels simetris, homogen, aditif, and positif."
  - "Academic year and term are not printed on the slides."
---

## Problem

Sifat-sifat dot product di $\mathbb{R}^n$

1. Apakah $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$?
2. Apakah $(k\mathbf{a}) \cdot \mathbf{b} = k(\mathbf{b} \cdot \mathbf{a})$?
3. Apakah $\mathbf{a} \cdot (\mathbf{b} + \mathbf{c}) = \mathbf{a} \cdot \mathbf{b} + \mathbf{a} \cdot \mathbf{c}$?
4. Hitunglah $\mathbf{a} \cdot \mathbf{a}$. Pada kasus-kasus seperti apakah $\mathbf{a} \cdot \mathbf{a} = 0$?

## Hint

Expand every dot product in coordinates, $\mathbf{a} \cdot \mathbf{b} = a_1b_1 + \cdots + a_nb_n$, and use the familiar properties of real addition and multiplication. For the last question, look at the sign of each term of $\mathbf{a} \cdot \mathbf{a}$.

## Solution

Let $\mathbf{a} = (a_1, \dots, a_n)$, $\mathbf{b} = (b_1, \dots, b_n)$, and $\mathbf{c} = (c_1, \dots, c_n)$.

1. Yes. $\mathbf{a} \cdot \mathbf{b} = a_1b_1 + \cdots + a_nb_n = b_1a_1 + \cdots + b_na_n = \mathbf{b} \cdot \mathbf{a}$, because multiplication of real numbers commutes. This is the symmetry property.
2. Yes. $(k\mathbf{a}) \cdot \mathbf{b} = (ka_1)b_1 + \cdots + (ka_n)b_n = k(a_1b_1 + \cdots + a_nb_n) = k(\mathbf{a} \cdot \mathbf{b})$, and $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$ by part 1, so the value is also $k(\mathbf{b} \cdot \mathbf{a})$. This is homogeneity.
3. Yes. $\mathbf{a} \cdot (\mathbf{b} + \mathbf{c}) = a_1(b_1 + c_1) + \cdots + a_n(b_n + c_n) = (a_1b_1 + \cdots + a_nb_n) + (a_1c_1 + \cdots + a_nc_n) = \mathbf{a} \cdot \mathbf{b} + \mathbf{a} \cdot \mathbf{c}$. This is additivity.
4. $\mathbf{a} \cdot \mathbf{a} = a_1^2 + \cdots + a_n^2$. Every term is a square, so every term is nonnegative and the sum is nonnegative. The sum is zero exactly when every $a_i = 0$, that is, exactly when $\mathbf{a} = \mathbf{0}$. This is positivity.
