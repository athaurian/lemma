---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 10
question_label: "Contoh 6"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 6: $C_{[1,3]}$.

$C_{[1,3]}$ adalah himpunan semua fungsi bernilai nyata yang kontinu di selang tertutup $[1,3]$.

$$C_{[1,3]} = \{f = f(x) : I \to R,\ x \in R\}$$

Operasi ($+$) didefinisikan sebagai berikut.

$$f + g = (f + g)(x) = f(x) + g(x)$$

Operasi ($\cdot$) didefinisikan sebagai berikut.

$$kf = (kf)(x) = kf(x)$$

Elemen nol di $C_{[1,3]}$: $0 = f_0(x) = 0,\ \forall x \in R$.

Untuk membuktikan $C_{[1,3]}$ ruang vektor, kesepuluh aksioma harus dipenuhi.

## Hint

Functions are added and scaled pointwise. Sums and scalar multiples of continuous functions are continuous, and every axiom for the function space is the corresponding axiom for the values in $R$ at each point $x$.

## Solution

Write $f$, $g$, $h$ for continuous functions on $[1,3]$ and $k, l$ for real scalars.

1. Closed under addition: $f + g$ is continuous on $[1,3]$, as a sum of continuous functions.
2. Commutative: $(f + g)(x) = f(x) + g(x) = g(x) + f(x) = (g + f)(x)$ for every $x$.
3. Associative: $(f + g) + h$ and $f + (g + h)$ both map $x$ to $f(x) + g(x) + h(x)$.
4. Zero element: the zero function $f_0(x) = 0$ is continuous and $(f + f_0)(x) = f(x) + 0 = f(x)$.
5. Additive inverse: $(-f)(x) = -f(x)$ is continuous and $(f + (-f))(x) = f(x) - f(x) = 0$.
6. Closed under scalar multiplication: $kf$ is continuous on $[1,3]$, because a constant times a continuous function is continuous.
7. Distributive over vector addition: $(k(f + g))(x) = k(f(x) + g(x)) = kf(x) + kg(x) = (kf + kg)(x)$.
8. Distributive over scalar addition: $((k + l)f)(x) = (k + l)f(x) = kf(x) + lf(x) = (kf + lf)(x)$.
9. Associative scalar multiplication: $(k(lf))(x) = k(lf(x)) = (kl)f(x) = ((kl)f)(x)$.
10. Scalar identity: $(1f)(x) = 1 \cdot f(x) = f(x)$.

All ten axioms are satisfied pointwise, so $C_{[1,3]}$ is a vector space.
