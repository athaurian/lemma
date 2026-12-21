---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 11
question_label: "Contoh 7"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 43)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 7: $D_{[0,1]}$.

$D_{[0,1]}$ adalah himpunan semua fungsi terdiferensial pada selang tertutup $[0,1]$.

Operasi ($+$) didefinisikan sebagai berikut.

$$f + g = (f + g)(x) = f(x) + g(x)$$

Operasi ($\cdot$) didefinisikan sebagai berikut.

$$kf = (kf)(x) = kf(x)$$

Elemen nol di $D_{[0,1]}$: $0 = f_0(x) = 0,\ \forall x \in R$.

Untuk membuktikan $D_{[0,1]}$ ruang vektor, kesepuluh aksioma harus dipenuhi.

## Hint

Sums and scalar multiples of differentiable functions are differentiable. The axioms then reduce to those of $R$ at each point $x$.

## Solution

Write $f$, $g$, $h$ for functions differentiable on $[0,1]$ and $k, l$ for real scalars.

1. Closed under addition: $f + g$ is differentiable on $[0,1]$, with $(f + g)' = f' + g'$.
2. Commutative: $(f + g)(x) = f(x) + g(x) = (g + f)(x)$ for every $x$.
3. Associative: $(f + g) + h$ and $f + (g + h)$ both map $x$ to $f(x) + g(x) + h(x)$.
4. Zero element: the zero function $f_0(x) = 0$ is differentiable and $(f + f_0)(x) = f(x) + 0 = f(x)$.
5. Additive inverse: $(-f)(x) = -f(x)$ is differentiable and $(f + (-f))(x) = 0$.
6. Closed under scalar multiplication: $kf$ is differentiable on $[0,1]$, with $(kf)' = kf'$.
7. Distributive over vector addition: $(k(f + g))(x) = k(f(x) + g(x)) = kf(x) + kg(x) = (kf + kg)(x)$.
8. Distributive over scalar addition: $((k + l)f)(x) = (k + l)f(x) = kf(x) + lf(x) = (kf + lf)(x)$.
9. Associative scalar multiplication: $(k(lf))(x) = k(lf(x)) = (kl)f(x) = ((kl)f)(x)$.
10. Scalar identity: $(1f)(x) = 1 \cdot f(x) = f(x)$.

All ten axioms are satisfied pointwise, so $D_{[0,1]}$ is a vector space.
