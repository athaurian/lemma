---
id: "calc1-worksheet-12-q05"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 12 Kalkulus 1 (MVT & Aplikasi Integral)"
paper_slug: "calc1-worksheet-12"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-12-q05.py"
source_files:
  - "calc_01/worksheets/worksheet_12_reg.pdf (p. 4-5)"
rubric_files: []
has_diagram: false
---

## Problem

5. Hitung volume solid yang diperoleh dengan melakukan rotasi (sumbu x) pada daerah yang diberikan berikut ini..

a. Daerah yang dibatasi oleh $y = x^2 - 4x + 5$, $x = 1$, $x = 4$, dan sumbu x

b. Daerah yang dibatasi oleh $y = (x-1)^2 + 1$, $x = -1$, $x = 3$, dan sumbu x

c. Daerah yang dibatasi oleh $y = e^x + 1$, $x = 0$, $x = 2$, dan sumbu x

## Hint

Rotation about the $x$-axis with the disk method gives $V = \pi\int_a^b \left[f(x)\right]^2 dx$. Check that each $f$ is nonnegative on its interval, expand the square, and integrate term by term.

## Solution

Each region is revolved about the $x$-axis, so by the disk method $V = \pi\displaystyle\int_a^b \left[f(x)\right]^2 dx$.

**a.** On $[1,4]$, $y = x^2-4x+5 = (x-2)^2+1 > 0$. Then

$$V = \pi\int_1^4 (x^2-4x+5)^2\,dx = \pi\int_1^4 \left(x^4 - 8x^3 + 26x^2 - 40x + 25\right)dx$$

$$= \pi\left[\frac{x^5}{5} - 2x^4 + \frac{26x^3}{3} - 20x^2 + 25x\right]_1^4 = \pi\left(\frac{1023}{5} - 510 + 546 - 300 + 75\right) = \boxed{\frac{78\pi}{5}} \approx 49.009.$$

**b.** On $[-1,3]$, with $u = x-1 \in [-2,2]$ and $y = u^2+1$,

$$V = \pi\int_{-1}^3 \left((x-1)^2+1\right)^2 dx = \pi\int_{-2}^{2} (u^2+1)^2\,du = \pi\int_{-2}^{2} (u^4+2u^2+1)\,du$$

$$= \pi\left[\frac{u^5}{5} + \frac{2u^3}{3} + u\right]_{-2}^{2} = 2\pi\left(\frac{32}{5} + \frac{16}{3} + 2\right) = \boxed{\frac{412\pi}{15}} \approx 86.289.$$

**c.** On $[0,2]$,

$$V = \pi\int_0^2 (e^x+1)^2\,dx = \pi\int_0^2 \left(e^{2x} + 2e^x + 1\right)dx = \pi\left[\frac{e^{2x}}{2} + 2e^x + x\right]_0^2$$

$$= \pi\left(\frac{e^4}{2} + 2e^2 + 2 - \frac12 - 2\right) = \boxed{\frac{\pi\left(e^4 + 4e^2 - 1\right)}{2}} \approx 130.619.$$
