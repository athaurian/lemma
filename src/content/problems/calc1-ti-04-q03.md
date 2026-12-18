---
id: "calc1-ti-04-q03"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 4 Kalkulus 1"
paper_slug: "calc1-ti-04"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-ti-04-q03.py"
source_files:
  - "calc_01/assignments/ti_04.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan fungsi f pada interval [0,3]:

$$f(x) = \begin{cases} \dfrac{x^3-1}{x-1} + x - 1, & x \ne 1 \\ 2, & x = 1 \end{cases}$$

a. Tentukan jumlah Riemann kanan dengan menggunakan 4 subinterval yang sama panjang

b. Tentukan apakah fungsi f(x) terintegralkan pada interval [0,3] berdasarkan teorema keterintegralan. Selanjutnya, tentukan nilai integral tentu menggunakan definisi integral tentu.

c. Bandingkan hasil pada bagian (a) dan (b), kemudian tentukan apakah jumlah Riemann kanan menghasilkan overestimate atau underestimate.

## Hint

For $x \ne 1$ the fraction simplifies, because $x^3-1 = (x-1)(x^2+x+1)$.

## Solution

**Simplifying f.** For $x \ne 1$,

$$\frac{x^3-1}{x-1} = x^2+x+1, \qquad\text{so}\qquad f(x) = x^2+x+1+x-1 = x^2+2x.$$

At $x = 1$ the function is defined separately as $f(1) = 2$, while $\lim_{x\to 1} f(x) = 3$.

**Part a: right Riemann sum with 4 equal subintervals.**
With $\Delta x = \dfrac{3-0}{4} = \dfrac34$, the right endpoints are $\dfrac34, \dfrac32, \dfrac94, 3$:

$$f\left(\tfrac34\right) = \tfrac{33}{16}, \qquad f\left(\tfrac32\right) = \tfrac{21}{4}, \qquad f\left(\tfrac94\right) = \tfrac{153}{16}, \qquad f(3) = 15.$$

$$R_4 = \frac34\left(\frac{33}{16} + \frac{84}{16} + \frac{153}{16} + \frac{240}{16}\right) = \frac34\cdot\frac{510}{16} = \frac{765}{32} = \boxed{23.90625}.$$

**Part b: integrability and the exact value.**
The function $f$ is bounded on $[0,3]$ (its values lie between $2$ and $15$) and it is discontinuous only at $x = 1$. A bounded function with a single discontinuity on a closed interval is Riemann integrable, which makes $f$ integrable on $[0,3]$.

Changing the value of $f$ at the single point $x = 1$ does not change any Riemann sum in the limit. The definite integral equals

$$\int_0^3 f(x)\,dx = \int_0^3 (x^2+2x)\,dx = \left[\frac{x^3}{3}+x^2\right]_0^3 = 9+9 = \boxed{18}.$$

This is also the result of the definition: for any partition and any sample points, the Riemann sums converge to $18$ as the norm of the partition approaches $0$.

**Part c: comparison.**
$R_4 = 23.90625 > 18 = \int_0^3 f(x)\,dx$, so the right Riemann sum is an **overestimate**. This is expected because $x^2+2x$ is increasing on $[0,3]$: on every subinterval the right endpoint attains the largest value of $f$, and the right sum can only overestimate the area.
