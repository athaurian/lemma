---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 13
question_label: "Contoh 9"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 9: $P^2$.

$P^2$: himpunan semua suku banyak berderajat paling banyak 2.

$$P^2 = \{p : p(x) = a_0 x^0 + a_1 x^1 + a_2 x^2,\ a_i \in R\}$$

Operasi ($+$) didefinisikan sebagai berikut.

$$p : p(x) = a_0 x^0 + a_1 x^1 + a_2 x^2$$
$$q : q(x) = b_0 x^0 + b_1 x^1 + b_2 x^2$$
$$p + q = (p + q)(x) = (a_0 + b_0) + (a_1 + b_1)x^1 + (a_2 + b_2)x^2$$

Operasi ($\cdot$) didefinisikan sebagai berikut.

$$kp = (kp)(x) = (ka_0) + (ka_1)x^1 + (ka_2)x^2$$

Elemen nol di $P^2$:

$$0 = 0x^0 + 0x^1 + 0x^2 = 0$$

Untuk membuktikan $P^2$ ruang vektor, kesepuluh aksioma harus dipenuhi.

## Hint

Identify each polynomial with its coefficient tuple $(a_0, a_1, a_2)$. The operations are componentwise, so the axioms are those of $R^3$.

## Solution

Identify $p = a_0 + a_1 x + a_2 x^2$ with its coefficient tuple $(a_0, a_1, a_2) \in R^3$.

1. Closed under addition: $p + q$ has coefficients $a_i + b_i \in R$, so it lies in $P^2$.
2. Commutative: $a_i + b_i = b_i + a_i$ for each coefficient.
3. Associative: $a_i + (b_i + c_i) = (a_i + b_i) + c_i$ for each coefficient.
4. Zero element: the zero polynomial has all coefficients $0$, and $a_i + 0 = a_i$.
5. Additive inverse: $-p$ has coefficients $-a_i$, and $a_i + (-a_i) = 0$.
6. Closed under scalar multiplication: $kp$ has coefficients $ka_i \in R$, so it lies in $P^2$.
7. Distributive over vector addition: $k(a_i + b_i) = ka_i + kb_i$ for each coefficient.
8. Distributive over scalar addition: $(k + l)a_i = ka_i + la_i$ for each coefficient.
9. Associative scalar multiplication: $k(la_i) = (kl)a_i$ for each coefficient.
10. Scalar identity: $1a_i = a_i$ for each coefficient.

Each axiom is the corresponding axiom in $R^3$ applied to the coefficient tuples, so $P^2$ is a vector space.
