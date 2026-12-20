---
id: "alin-npc-lk-08-q05"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 5-7)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 5-7)"
has_diagram: false
has_illegible: false
rubric_typo_suspected: true
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

Contoh-contoh transformasi linear umum

a. $T : C_{(-\infty,\infty)} \to C^1_{(-\infty,\infty)}$ dengan $T(\mathbf{p}) = \int_0^x p(t)\,dt$ untuk sembarang $\mathbf{p} = p(x)$, $p(x) \in C_{(-\infty,\infty)}$ dan $k$ adalah sembarang skalar.

Bukti

b. $T : P^3 \to P^2$ dengan $T(a+bx+cx^2+dx^3) = (2a+b-c)+(a-b+2c-5d)x+(a-d)x^2$ untuk sembarang $p(x) = a+bx+cx^2+dx^3$, $q(x) = e+fx+gx^2+hx^3 \in P^3$ dan $t$ adalah sembarang skalar.

Bukti

## Hint

In both parts, check $T(p+q) = T(p) + T(q)$ and $T(kp) = kT(p)$ using the linearity of the integral and the linearity of polynomial coefficients.

## Solution

a. For $p_1, p_2 \in C_{(-\infty,\infty)}$,

$$T(p_1 + p_2) = \int_0^x (p_1(t) + p_2(t))\,dt = \int_0^x p_1(t)\,dt + \int_0^x p_2(t)\,dt = T(p_1) + T(p_2),$$

and for $k \in \mathbb{R}$,

$$T(kp_1) = \int_0^x kp_1(t)\,dt = k\int_0^x p_1(t)\,dt = kT(p_1).$$

Hence $T$ is linear.

b. Write $p(x) = a+bx+cx^2+dx^3$ and $q(x) = e+fx+gx^2+hx^3$. Then

$$T(p+q) = T((a+e)+(b+f)x+(c+g)x^2+(d+h)x^3)$$

$$= (2(a+e)+(b+f)-(c+g)) + ((a+e)-(b+f)+2(c+g)-5(d+h))x + ((a+e)-(d+h))x^2 = T(p) + T(q).$$

Similarly,

$$T(tp) = T(ta+tbx+tcx^2+tdx^3) = (2ta+tb-tc) + (ta-tb+2tc-5td)x + (ta-td)x^2 = tT(p).$$

Hence $T$ is linear.

## Rubric Notes

Official answer key (Pembahasan LK 8, pp. 5-7), verbatim with elisions as [...], since the full derivation is reproduced in the Solution:

> a. $T(p_1 + p_2) = T(p_1) + T(p_2)$ [...] Terbukti bahwa $T$ adalah transformasi linear
>
> b. [...] $T(p(x) + q(x)) = T(p(x)) + T(q(x))$
>
> $$T(p(x) + q(x)) = T(a + bx + cx^2 + dx^3 + e + fx + gx^2 + hx^3) = \ldots = (2j + k - l) + (j - k + 2l - 5m)x + (j - m)x^2$$
>
> $$T(p(x)) + T(q(x)) = (2a + b - c) + (a - b + 2c - 5d)x + (a - d)x^2 + (2e + f - g) + (e - f + 2g - 5g)x + (e - h)x^2$$
>
> $$= (2(a + e) + (b + f) - (c + g)) + ((a + e) - (b + f) + 2(c + g) - 5(d + h))x + ((a + e) - (d + h))x^2$$
>
> $$= (2j + k - l) + (j - k + 2l - 5m)x + (j - m)x^2$$
>
> Catatan: Terdapat beberapa simplifikasi untuk tahap di atas
>
> - $a + e = j$
> - $b + f = k$
> - $c + g = l$
> - $d + h = m$
>
> [...] Terbukti bahwa $T$ adalah transformasi linear

[Verification Note: In the printed expansion of $T(p(x)) + T(q(x))$ the terms $(2e + f - g) + (e - f + 2g - 5g)x + (e - h)x^2$ should read $(2e + f - g) + (e - f + 2g - 5h)x + (e - h)x^2$. SymPy confirms that the corrected sum equals $T(p) + T(q)$ for random integer coefficients.]
