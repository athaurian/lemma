---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 10
question_label: "Contoh 9"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 46-50)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Ruang Vektor Umum deck. No rubric or answer key exists."
  - "The zero-element line on p. 46 is headed $P^4$ although the example is $P^2$; transcribed as printed."
  - "The slide's axiom-3 line on p. 49 drops a plus sign between $(a_0 + b_0 + c_0)$ and $(a_1 + b_1 + c_1)x^1$; the solution here is correct."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 9: $P^2$.

$P^2$: himpunan semua suku banyak berderajat paling banyak 2.

$$P^2 = \{p : p(x) = a_0x^0 + a_1x^1 + a_2x^2 \mid a_i, i \in R\}$$

Operasi ($+$) didefinisikan sebagai berikut:

$$\mathbf{p} : p(x) = a_0x^0 + a_1x^1 + a_2x^2$$

$$\mathbf{q} : q(x) = b_0x^0 + b_1x^1 + b_2x^2$$

$$\mathbf{p} + \mathbf{q} = (p + q)(x) = (a_0 + b_0) + (a_1 + b_1)x^1 + (a_2 + b_2)x^2$$

Operasi ($\cdot$) didefinisikan sebagai berikut:

$$k\mathbf{p} = (kp)(x) = (ka_0) + (ka_1)x^1 + (ka_2)x^2$$

Elemen nol di $P^4$: $\mathbf{0} = 0x^0 + 0x^1 + 0x^2 = 0$.

Untuk membuktikan $P^2$ ruang vektor, kesepuluh aksioma harus dipenuhi.

## Hint

Identify each polynomial with its coefficient triple $(a_0, a_1, a_2)$. Addition and scalar multiplication act on the coefficients, so $P^2$ behaves exactly like $R^3$.

## Solution

Write $\mathbf{p} = (a_0, a_1, a_2)$, $\mathbf{q} = (b_0, b_1, b_2)$, $\mathbf{r} = (c_0, c_1, c_2)$ for coefficient triples, with $\mathbf{0} = (0, 0, 0)$. The slide verifies the axioms in the following order.

1. Axiom 1 (closure under addition): the sum has coefficients $a_i + b_i \in R$, so it is again a polynomial of degree at most 2.
2. Axiom 6 (closure under scalar multiplication): the product has coefficients $ka_i \in R$, so it is again a polynomial of degree at most 2.
3. Axiom 4 (zero element): $\mathbf{p} + \mathbf{0}$ has coefficients $a_i + 0 = a_i$, so it equals $\mathbf{p}$.
4. Axiom 10 (scalar identity): $1\mathbf{p}$ has coefficients $1 \cdot a_i = a_i$, so it equals $\mathbf{p}$.
5. Axiom 5 (additive inverse): $-\mathbf{p} = (-a_0, -a_1, -a_2)$ and $\mathbf{p} + (-\mathbf{p})$ has coefficients $a_i - a_i = 0$.
6. Axiom 2 (commutativity): $a_i + b_i = b_i + a_i$ in every coefficient, so $\mathbf{p} + \mathbf{q} = \mathbf{q} + \mathbf{p}$.
7. Axiom 3 (associativity): $(\mathbf{p} + \mathbf{q}) + \mathbf{r}$ and $\mathbf{p} + (\mathbf{q} + \mathbf{r})$ both have coefficient $a_i + b_i + c_i$.
8. Axiom 7 (distributivity of scalar multiplication over vector addition): $k(\mathbf{p} + \mathbf{q})$ has coefficients $k(a_i + b_i) = ka_i + kb_i$, the coefficients of $k\mathbf{p} + k\mathbf{q}$.
9. Axiom 8 (distributivity of scalar addition over a vector): $(k + l)\mathbf{p}$ has coefficients $(k + l)a_i = ka_i + la_i$, the coefficients of $k\mathbf{p} + l\mathbf{p}$.
10. Axiom 9 (associativity of scalar multiplication): $k(l\mathbf{p})$ has coefficients $k(la_i) = (kl)a_i$, the coefficients of $(kl)\mathbf{p}$.

All ten axioms are satisfied coefficientwise, so $P^2$ is a vector space over $R$.
