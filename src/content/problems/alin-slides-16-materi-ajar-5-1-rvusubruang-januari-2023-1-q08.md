---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 8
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 36-40)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Ruang Vektor Umum deck. No rubric or answer key exists."
  - "The zero-element line on p. 37 is headed $D_{[1,3]}$ although the example is $D_{[0,1]}$; transcribed as printed."
  - "The closure arguments on p. 38 quote the interval $[1,3]$ from the previous example; the example is $D_{[0,1]}$."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 7: $D[a,b]$.

$D[a,b]$ adalah himpunan semua fungsi terdiferensial pada selang tertutup $[a,b]$.

Sebuah fungsi bilangan nyata terdiferensial pada suatu titik jika turunannya ada pada di titik tersebut.

Contoh fungsi terdiferensial: $f(x) = \sin(x)$.

Setiap fungsi terdiferensial pasti kontinu, tetapi tidak semua fungsi kontinu merupakan fungsi terdiferensial.

Contoh 7 (lanjutan): $D[0,1]$.

$D[0,1]$ adalah himpunan semua fungsi terdeferensial pada selang tertutup $[0,1]$.

Operasi ($+$) didefinisikan sebagai berikut:

$$f + g = (f + g)(x) = f(x) + g(x)$$

Operasi ($\cdot$) didefinisikan sebagai berikut:

$$kf = (kf)(x) = kf(x)$$

Elemen nol di $D_{[1,3]}$: $0 = f_0(x) = 0,\ \forall x \in R$.

$f_0(x)$ adalah fungsi yang memetakan ke 0 untuk nilai $x$ berapa pun.

Untuk membuktikan $D[0,1]$ ruang vektor, kesepuluh aksioma harus dipenuhi.

## Hint

Functions are added and scaled pointwise. Sums and scalar multiples of differentiable functions are differentiable, and each axiom for the function space is the corresponding axiom for the values in $R$ at every point $x$.

## Solution

Write $f$, $g$, $h$ for functions in $D[0,1]$ and $k, l$ for real scalars. The slide verifies the axioms in the following order.

1. Axiom 1 (closure under addition): $f + g$ is differentiable on $[0,1]$, because the sum of two differentiable functions is differentiable, so $f + g \in D[0,1]$.
2. Axiom 6 (closure under scalar multiplication): $kf$ is differentiable on $[0,1]$, because a constant multiple of a differentiable function is differentiable, so $kf \in D[0,1]$.
3. Axiom 4 (zero element): the zero function $f_0$ is differentiable and $(f + f_0)(x) = f(x) + 0 = f(x)$.
4. Axiom 10 (scalar identity): $(1f)(x) = 1 \cdot f(x) = f(x)$.
5. Axiom 5 (additive inverse): $(-f)(x) = -f(x)$ is differentiable and $(f + (-f))(x) = f(x) - f(x) = 0$.
6. Axiom 2 (commutativity): $(f + g)(x) = f(x) + g(x) = g(x) + f(x) = (g + f)(x)$ for every $x$, because addition in $R$ is commutative.
7. Axiom 3 (associativity): $((f + g) + h)(x) = f(x) + g(x) + h(x) = (f + (g + h))(x)$ for every $x$.
8. Axiom 7 (distributivity of scalar multiplication over vector addition): $(k(f + g))(x) = k(f(x) + g(x)) = kf(x) + kg(x) = (kf + kg)(x)$.
9. Axiom 8 (distributivity of scalar addition over a vector): $((k + l)f)(x) = (k + l)f(x) = kf(x) + lf(x) = (kf + lf)(x)$.
10. Axiom 9 (associativity of scalar multiplication): $(k(lf))(x) = k(lf(x)) = (kl)f(x) = ((kl)f)(x)$.

All ten axioms are satisfied pointwise, so $D[0,1]$ is a vector space over $R$.
