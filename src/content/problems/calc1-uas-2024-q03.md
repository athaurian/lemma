---
id: "calc1-uas-2024-q03"
course: "calc1"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2024/2025)"
paper_slug: "calc1-uas-2024"
question_number: 3
question_label: "3"
points: 15
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2024-q03.py"
source_files:
  - "calc_01/exams/uas-2024/uas_2024_soal.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui $f(x) = 2x^2 - 1$ adalah fungsi yang terdefinisi pada interval $[0, 3]$.

(a) Tentukan hasil dari $\int_0^3 f(x)\,dx$ menggunakan definisi dari integral Riemann.

(b) Tentukan semua nilai $c$ sehingga $f(c)$ merupakan rata-rata dari nilai $f$ pada interval tersebut.

## Hint

For (a), split $[0,3]$ into $n$ equal parts, use right endpoints, and take the limit of the Riemann sum as $n \to \infty$. For (b), the average value of $f$ on $[a,b]$ is $\frac{1}{b-a}\int_a^b f(x)\,dx$.

## Solution

**(a)** Divide $[0,3]$ into $n$ equal subintervals of width $\Delta x = \frac{3}{n}$, with right endpoints $x_i = \frac{3i}{n}$ for $i = 1, \dots, n$. The Riemann sum is

$$S_n = \sum_{i=1}^n f(x_i)\,\Delta x = \sum_{i=1}^n \left(2\cdot\frac{9i^2}{n^2} - 1\right)\frac{3}{n} = \frac{54}{n^3}\sum_{i=1}^n i^2 - \frac{3}{n}\cdot n.$$

Using $\sum_{i=1}^n i^2 = \frac{n(n+1)(2n+1)}{6}$,

$$S_n = \frac{54}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} - 3 = \frac{9(n+1)(2n+1)}{n^2} - 3 = 15 + \frac{27}{n} + \frac{9}{n^2}.$$

Taking the limit,

$$\int_0^3 f(x)\,dx = \lim_{n\to\infty} S_n = \boxed{15}.$$

As a check, the fundamental theorem of calculus yields $\left[\frac{2x^3}{3} - x\right]_0^3 = 18 - 3 = 15$.

**(b)** The average value of $f$ on $[0,3]$ is

$$\bar{f} = \frac{1}{3-0}\int_0^3 f(x)\,dx = \frac{15}{3} = 5.$$

Solve $f(c) = 5$:

$$2c^2 - 1 = 5 \quad\Longrightarrow\quad c^2 = 3 \quad\Longrightarrow\quad c = \pm\sqrt{3}.$$

Only $c = \sqrt{3} \approx 1.732$ lies in $[0,3]$. The other root $c = -\sqrt{3}$ lies outside the interval, so the only value is $c = \boxed{\sqrt{3}}$.
