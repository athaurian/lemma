---
id: "calc1-worksheet-11-q02"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 11: Integral Tentu"
paper_slug: "calc1-worksheet-11"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-11-q02.py"
source_files:
  - "calc_01/worksheets/worksheet_11_reg.pdf (pp. 2-3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. Ikuti langkah-langkah berikut ini untuk menentukan $\int_0^2 (x^2 - 2)\,dx$ dengan nilai n tertentu (banyaknya partisi) dan jenis jumlahan Riemann yang digunakan. <!-- docstyle:ignore PUNCT-LIST-PERIOD -->

- Buatlah sketsa fungsi (integrand) pada interval yang diberikan
- Hitung $\Delta x$ dan tentukan nilai-nilai batas subinterval $x_0, x_1, \ldots, x_n$, dengan asumsi tiap partisi mempunyai lebar yang sama
- Hitung jumlahan Riemann-nya

a. n = 4 dengan jumlahan Riemann kanan

b. n = 8 dengan jumlahan Riemann kanan

c. n = 8 dengan jumlahan Riemann kiri

Tentukan jumlahan Riemann (hasil dari (a), (b) atau (c)) yang hasil estimasinya paling akurat. Anda bisa menggunakan teorema dasar kalkulus 2 untuk mendapatkan hasil dari integral tentu yang diberikan.

## Hint

A right Riemann sum samples the integrand at the right endpoint of each subinterval, a left sum at the left endpoint. With $n$ equal parts of $[0,2]$, $\Delta x = 2/n$ and the endpoints are $x_i = 2i/n$. After computing the three sums, compare each one with the exact value from the Fundamental Theorem of Calculus to decide which estimate is most accurate.

## Solution

With $f(x) = x^2 - 2$ on $[0,2]$ and $n$ equal subintervals,

$$\Delta x = \frac{2-0}{n} = \frac{2}{n}, \qquad x_i = a + i\,\Delta x = \frac{2i}{n}.$$

**Sketch of the integrand.** On $[0,2]$ the parabola opens upward with its vertex at $(0,-2)$, increases from $f(0) = -2$ to $f(2) = 2$, and crosses the $x$-axis at $x = \sqrt{2}$.

**Right Riemann sums.** Sampling at the right endpoint of each subinterval,

$$R_n = \sum_{i=1}^{n} f(x_i)\,\Delta x = \frac{2}{n}\sum_{i=1}^{n}\left(\frac{4i^2}{n^2} - 2\right) = \frac{2}{n}\left(\frac{4}{n^2}\cdot\frac{n(n+1)(2n+1)}{6} - 2n\right).$$

a. For $n = 4$: $\Delta x = \frac{1}{2}$ and the sample points are $\frac{1}{2}, 1, \frac{3}{2}, 2$, so

$$R_4 = \frac{1}{2}\left[\left(\frac{1}{4}-2\right) + (1-2) + \left(\frac{9}{4}-2\right) + (4-2)\right] = \frac{1}{2}\left(-\frac{7}{4} - 1 + \frac{1}{4} + 2\right) = \boxed{-\frac{1}{4}}.$$

b. For $n = 8$: $\Delta x = \frac{1}{4}$ and the sample points are $\frac{i}{4}$ for $i = 1, \ldots, 8$, so

$$R_8 = \frac{1}{4}\sum_{i=1}^{8}\left(\frac{i^2}{16} - 2\right) = \frac{1}{4}\left(\frac{204}{16} - 16\right) = \frac{1}{4}\left(\frac{51}{4}-\frac{64}{4}\right) = \boxed{-\frac{13}{16}}.$$

c. Left sum with $n = 8$: the sample points are $\frac{i}{4}$ for $i = 0, \ldots, 7$, so

$$L_8 = \frac{1}{4}\sum_{i=0}^{7}\left(\frac{i^2}{16} - 2\right) = \frac{1}{4}\left(\frac{140}{16} - 16\right) = \frac{1}{4}\left(\frac{35}{4}-\frac{64}{4}\right) = \boxed{-\frac{29}{16}}.$$

**Exact value (FTC 2).**

$$\int_0^2 (x^2 - 2)\,dx = \left[\frac{x^3}{3} - 2x\right]_0^2 = \frac{8}{3} - 4 = \boxed{-\frac{4}{3}}.$$

**Most accurate estimate.** Compare the absolute errors against $-\frac{4}{3}$:

| Estimate | Value | Absolute error |
| --- | --- | --- |
| (a) $R_4$ | $-\frac{1}{4}$ | $\frac{13}{12} \approx 1.083$ |
| (b) $R_8$ | $-\frac{13}{16}$ | $\frac{25}{48} \approx 0.521$ |
| (c) $L_8$ | $-\frac{29}{16}$ | $\frac{23}{48} \approx 0.479$ |

So (c), the left Riemann sum with $n = 8$, is the most accurate estimate of the three. This fits the geometry: $f$ is increasing on $[0,2]$, so every right sum overestimates the integral and every left sum underestimates it, and for this function the $n = 8$ left sum happens to fall closer to the exact value than the $n = 8$ right sum.
