---
id: calc1-slides-07-integral-tentu-q09
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 07 Integral Tentu
paper_slug: calc1-slides-07-integral-tentu
question_number: 9
question_label: Latihan 2
points: null
language: id
topics:
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-07-integral-tentu-q09.py
source_files:
- calc_01/slides/07_integral_tentu.pdf (p. 26)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-slides-07-integral-tentu-q10
also_appeared_in:
- calc1-slides-07-integral-tentu-q10
- calc1-slides-07-integral-tentu-q08
---

## Problem

Selesaikan integral tentu berikut dengan definisi intergal:

$$\int_0^2 (x^2+1)\,dx$$

## Hint

Partition $[0,2]$ into $n$ equal parts and use right endpoints, then take the limit of the Riemann sum.

## Solution

With $\Delta x = \frac{2}{n}$ and $\bar{x}_i = x_i = \frac{2i}{n}$,

$$R_n = \sum_{i=1}^{n}\left(\frac{4i^2}{n^2} + 1\right)\frac{2}{n} = \frac{8}{n^3}\sum_{i=1}^{n} i^2 + \frac{2}{n}\sum_{i=1}^{n} 1 = \frac{8}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} + 2.$$

In the limit $n \to \infty$ the first term equals $\frac{8 \cdot 2}{6} = \frac{8}{3}$, so

$$\int_0^2 (x^2+1)\,dx = \frac{8}{3} + 2 = \boxed{\frac{14}{3}}.$$
