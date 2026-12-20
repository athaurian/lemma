---
id: "alin-uas-pilgan-uas-alin-20-21-1-q27"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 27
question_label: "27"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$f(\mathbf{a}, \mathbf{b}) = a_1b_1 + 2a_2b_2 + a_3b_3$'
  - key: "b"
    text: '$\langle \mathbf{a}, \mathbf{b} \rangle = 2a_1b_1 + a_2b_2$'
  - key: "c"
    text: '$\langle \mathbf{a}, \mathbf{b} \rangle = b_1 + a_2b_2 + 3a_3b_3$'
  - key: "d"
    text: '$f(\mathbf{a}, \mathbf{b}) = 4a_1b_1 + a_2b_2 - a_3b_3$'
correct_choice:
  - "a"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-pilgan-uas-alin-20-21-1-q27.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan ruang vektor $R^3$ dan sembarang vektor $a = (a_1, a_2, a_3)$ dan $b = (b_1, b_2, b_3)$. Fungsi berikut ini yang merupakan hasil kali dalam di $R^3$ adalah...

## Hint

An inner product must be symmetric, bilinear and positive definite: $\langle \mathbf{a}, \mathbf{a} \rangle \ge 0$ with equality only for $\mathbf{a} = \mathbf{0}$.

## Solution

A function on $R^3 \times R^3$ is an inner product when it is symmetric, bilinear, and positive definite.

- **a:** $f(\mathbf{a}, \mathbf{b}) = a_1b_1 + 2a_2b_2 + a_3b_3$ is symmetric and bilinear, and $f(\mathbf{a}, \mathbf{a}) = a_1^2 + 2a_2^2 + a_3^2 \ge 0$, equal to $0$ only when $\mathbf{a} = \mathbf{0}$. This is an inner product (the coefficient matrix $\operatorname{diag}(1,2,1)$ is positive definite).
- **b:** $2a_1^2 + a_2^2$ ignores $a_3$, so $(0,0,1)$ has norm $0$. Not positive definite.
- **c:** the term $b_1$ does not depend on $\mathbf{a}$ symmetrically ($\langle \mathbf{a}, \mathbf{b} \rangle \neq \langle \mathbf{b}, \mathbf{a} \rangle$ in general), so it is not even symmetric.
- **d:** $4a_1^2 + a_2^2 - a_3^2$ is negative for $\mathbf{a} = (0,0,1)$. Not positive definite.

The answer is **a**.
