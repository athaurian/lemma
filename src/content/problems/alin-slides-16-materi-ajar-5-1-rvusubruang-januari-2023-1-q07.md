---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 7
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 30-35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Ruang Vektor Umum deck. No rubric or answer key exists."
  - "The illustrative graph on p. 32 is omitted; its printed line for $(10f)(x)$ is inconsistent with $f(x) = x^2 + 2x + 1$."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 6: $C[a,b]$.

$C[a,b]$ adalah himpunan semua fungsi bernilai nyata yang kontinu pada interval selang tertutup $[a,b]$.

Fungsi $f$ kontinu pada titik $c$ di domainnya jika limit $f(x)$ sebagaimana $x$ mendekati $c$ melalui domain $f$ ada dan bernilai $f(c)$.

$$\lim_{x \to c} f(x) = f(c)$$

Fungsi bernilai nyata kontinu memetakan himpunan bilangan nyata ke bilangan nyata.

Contoh fungsi kontinu:

- $f(x) = \sin(x)$
- Fungsi suku banyak, misal: $f(x) = ax^2 + bx + c$

Contoh bukan fungsi kontinu: $f(x) = \dfrac{\sin(x)}{x}$, $f(x)$ diskontinu saat $x = 0$.

Contoh 6: $C[1,3]$.

$C[1,3]$ adalah himpunan semua fungsi bernilai nyata yang kontinu di selang tertutup $[1,3]$.

$$C[1,3] = \{f = f(x) : I \to R,\ x \in R\}$$

Operasi ($+$) didefinisikan sebagai berikut:

$$f + g = (f + g)(x) = f(x) + g(x)$$

Operasi ($\cdot$) didefinisikan sebagai berikut:

$$kf = (kf)(x) = kf(x)$$

Elemen nol di $C[1,3]$: $0 = f_0(x) = 0,\ \forall x \in R$.

$f_0(x)$ adalah fungsi yang memetakan ke 0 untuk nilai $x$ berapa pun.

Untuk membuktikan $C[1,3]$ ruang vektor, kesepuluh aksioma harus dipenuhi.

## Hint

Functions are added and scaled pointwise. Sums and scalar multiples of continuous functions are continuous, and each axiom for the function space is the corresponding axiom for the values in $R$ at every point $x$.

## Solution

Write $f$, $g$, $h$ for functions in $C[1,3]$ and $k, l$ for real scalars. The slide verifies the axioms in the following order.

1. Axiom 1 (closure under addition): $f + g$ is continuous on $[1,3]$, because the sum of two continuous functions is continuous, so $f + g \in C[1,3]$.
2. Axiom 6 (closure under scalar multiplication): $kf$ is continuous on $[1,3]$, because a constant multiple of a continuous function is continuous, so $kf \in C[1,3]$.
3. Axiom 4 (zero element): the zero function $f_0$ is continuous and $(f + f_0)(x) = f(x) + 0 = f(x)$.
4. Axiom 10 (scalar identity): $(1f)(x) = 1 \cdot f(x) = f(x)$.
5. Axiom 5 (additive inverse): $(-f)(x) = -f(x)$ is continuous and $(f + (-f))(x) = f(x) - f(x) = 0$.
6. Axiom 2 (commutativity): $(f + g)(x) = f(x) + g(x) = g(x) + f(x) = (g + f)(x)$ for every $x$, because addition in $R$ is commutative.
7. Axiom 3 (associativity): $((f + g) + h)(x) = f(x) + g(x) + h(x) = (f + (g + h))(x)$ for every $x$.
8. Axiom 7 (distributivity of scalar multiplication over vector addition): $(k(f + g))(x) = k(f(x) + g(x)) = kf(x) + kg(x) = (kf + kg)(x)$.
9. Axiom 8 (distributivity of scalar addition over a vector): $((k + l)f)(x) = (k + l)f(x) = kf(x) + lf(x) = (kf + lf)(x)$.
10. Axiom 9 (associativity of scalar multiplication): $(k(lf))(x) = k(lf(x)) = (kl)f(x) = ((kl)f)(x)$.

All ten axioms are satisfied pointwise, so $C[1,3]$ is a vector space over $R$.
