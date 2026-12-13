---
id: "calc1-uas-2025-q02"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2025/2026)"
paper_slug: "calc1-uas-2025"
question_number: 2
question_label: "2"
points: 20
language: "id"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2025-q02.py"
source_files:
  - "calc_01/exams/uas-2025/uas_2025_official.pdf (p. 4)"
  - "calc_01/exams/uas-2025/uas_2025_soal.pdf (p. 4)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The scan copy reads '(b) s.d. (c)' in part d, the official PDF reads '(a) s.d. (c)'. The official PDF is used."
---

## Problem

Diketahui fungsi $f(x) = x^2 + 2$ terdefinisi pada interval $[1,4]$ dan terdapat sebuah persegi panjang dengan panjang alas berimpit pada interval tersebut di sumbu-$x$ seperti yang diperlihatkan pada grafik di bawah ini.

![Graph of f(x) = x^2 + 2 on [1,4] with a rectangle of equal area standing on the interval](/diagrams/calc1-uas-2025-q02-fig1-fallback.png)

Jika luas persegi panjang tersebut sama dengan luas area di bawah kurva $f(x)$, tentukan:

a. nilai $\int_1^4 f(x)\,dx$ menggunakan definisi dari integral tentu (Riemann Integral).

b. panjang ($p$) dan lebar ($l$) dari persegi panjang tersebut.

c. nilai $x$ ketika tinggi kurva $f(x)$ sama dengan lebar ($l$) persegi panjang tersebut ($f(x) = l$).

d. kaitan jawaban Anda pada (a) s.d. (c) dengan teorema nilai rata-rata untuk integral.

## Hint

For (a), slice $[1,4]$ into $n$ equal parts and let $n \to \infty$ in the right-endpoint Riemann sum. For (b) to (d), the rectangle has the same area as the region, and the mean value theorem identifies the height with $f$ at some interior point.

## Solution

a. Take $n$ subintervals of equal width $\Delta x = \frac{3}{n}$ and evaluate $f$ at the right endpoints $x_i = 1 + \frac{3i}{n}$:

$$S_n = \sum_{i=1}^{n} \left[\left(1+\frac{3i}{n}\right)^2 + 2\right]\frac{3}{n} = \frac{3}{n}\left(3n + \frac{6}{n}\cdot\frac{n(n+1)}{2} + \frac{9}{n^2}\cdot\frac{n(n+1)(2n+1)}{6}\right).$$

Simplifying,

$$S_n = 27 + \frac{45}{2n} + \frac{9}{2n^2},$$

so

$$\int_1^4 (x^2+2)\,dx = \lim_{n\to\infty} S_n = \boxed{27}.$$

b. The base of the rectangle is the interval $[1,4]$, so $p = 4 - 1 = \boxed{3}$. Its area equals the area under the curve, $27$, hence its height is $l = \frac{27}{3} = \boxed{9}$.

c. Solve $f(x) = l$, that is $x^2 + 2 = 9$, so $x^2 = 7$ and $x = \sqrt{7} \approx 2.65$. The negative root $-\sqrt{7}$ lies outside $[1,4]$, so $x = \boxed{\sqrt{7}}$.

d. The average value of $f$ on $[1,4]$ is

$$\bar{f} = \frac{1}{4-1}\int_1^4 f(x)\,dx = \frac{27}{3} = 9 = l.$$

The mean value theorem for integrals states that a continuous $f$ on $[a,b]$ attains its average value at some point $c \in (a,b)$, and here $c = \sqrt{7}$ from part (c). The rectangle of width $p = 3$ and height $l = 9$ therefore has the same area as the region under the curve, and its height equals the height of the curve at $x = \sqrt{7}$.
