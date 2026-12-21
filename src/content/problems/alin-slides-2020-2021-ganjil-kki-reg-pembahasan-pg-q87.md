---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q87"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 27
question_label: "27"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$f(\mathbf{a}, \mathbf{b}) = a_{1}b_{1} + 2a_{2}b_{2} + a_{3}b_{3}$'
  - key: "b"
    text: '$\langle \mathbf{a}, \mathbf{b} \rangle = 2a_{1}b_{1} + a_{2}b_{2}$'
  - key: "c"
    text: '$\langle \mathbf{a}, \mathbf{b} \rangle = b_{1} + a_{2}b_{2} + 3a_{3}b_{3}$'
  - key: "d"
    text: '$f(\mathbf{a}, \mathbf{b}) = 4a_{1}b_{1} + a_{2}b_{2} - a_{3}b_{3}$'
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 29)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: a is selected and highlighted."
---

## Problem

Diberikan ruang vektor $R^{3}$ dan sembarang vektor $a = (a_{1}, a_{2}, a_{3})$ dan $b = (b_{1}, b_{2}, b_{3})$. Fungsi berikut ini yang merupakan hasil kali dalam di $R^{3}$ adalah...

a. $f(\mathbf{a}, \mathbf{b}) = a_{1}b_{1} + 2a_{2}b_{2} + a_{3}b_{3}$

b. $\langle \mathbf{a}, \mathbf{b} \rangle = 2a_{1}b_{1} + a_{2}b_{2}$

c. $\langle \mathbf{a}, \mathbf{b} \rangle = b_{1} + a_{2}b_{2} + 3a_{3}b_{3}$

d. $f(\mathbf{a}, \mathbf{b}) = 4a_{1}b_{1} + a_{2}b_{2} - a_{3}b_{3}$

## Hint

An inner product must be symmetric, bilinear, and positive definite. Test $f(a, a)$ and look for missing variables.

## Solution

- a. is an inner product: symmetric, bilinear, and $f(\mathbf{a}, \mathbf{a}) = a_{1}^{2} + 2a_{2}^{2} + a_{3}^{2} > 0$ for $\mathbf{a} \neq \mathbf{0}$.
- b. is missing $a_{3}b_{3}$, so $f((0,0,1), (0,0,1)) = 0$ for a nonzero vector.
- c. is not symmetric (the first term is $b_{1}$), and $f(\mathbf{a}, \mathbf{a}) = a_{1} + a_{2}^{2} + 3a_{3}^{2}$ can be negative.
- d. has $f((0,0,1), (0,0,1)) = -1 < 0$.

The answer is **a**.
