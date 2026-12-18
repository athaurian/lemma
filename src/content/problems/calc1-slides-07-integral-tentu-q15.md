---
id: "calc1-slides-07-integral-tentu-q15"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 07 Integral Tentu"
paper_slug: "calc1-slides-07-integral-tentu"
question_number: 15
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-07-integral-tentu-q15.py"
source_files:
  - "calc_01/slides/07_integral_tentu.pdf (p. 41)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}} x^2 \sin^2(x^3) \cos^2(x^3)\,dx$$

## Hint

The integrand is even, so fold the interval to $[0, \frac{\pi}{2}]$. Then substitute $u = x^3$, which absorbs the factor $x^2\,dx$, and use $\sin^2 u \cos^2 u = \frac{1}{4}\sin^2(2u)$.

## Solution

The integrand is even, because replacing $x$ by $-x$ changes nothing. The integral equals

$$2\int_0^{\frac{\pi}{2}} x^2 \sin^2(x^3) \cos^2(x^3)\,dx.$$

Set $u = x^3$, $du = 3x^2\,dx$. The bounds become $u = 0$ and $u = \frac{\pi^3}{8}$, so

$$2\int_0^{\frac{\pi}{2}} x^2 \sin^2(x^3) \cos^2(x^3)\,dx = \frac{2}{3}\int_0^{\frac{\pi^3}{8}} \sin^2 u \cos^2 u\,du.$$

Using $\sin^2 u \cos^2 u = \frac{1}{4}\sin^2(2u) = \frac{1}{8}(1 - \cos 4u)$, so

$$\frac{2}{3}\cdot\frac{1}{8}\int_0^{\frac{\pi^3}{8}} (1 - \cos 4u)\,du = \frac{1}{12}\left[u - \frac{\sin 4u}{4}\right]_0^{\frac{\pi^3}{8}} = \frac{1}{12}\left(\frac{\pi^3}{8} - \frac{\sin\frac{\pi^3}{2}}{4}\right).$$

The value is

$$\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}} x^2 \sin^2(x^3) \cos^2(x^3)\,dx = \boxed{\frac{\pi^3}{96} - \frac{\sin\frac{\pi^3}{2}}{48}}.$$
