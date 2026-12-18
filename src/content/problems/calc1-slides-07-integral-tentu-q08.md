---
id: calc1-slides-07-integral-tentu-q08
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 07 Integral Tentu
paper_slug: calc1-slides-07-integral-tentu
question_number: 8
question_label: Latihan 1
points: null
language: id
topics:
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-07-integral-tentu-q08.py
source_files:
- calc_01/slides/07_integral_tentu.pdf (p. 26)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-slides-07-integral-tentu-q10
also_appeared_in:
- calc1-slides-07-integral-tentu-q10
- calc1-slides-07-integral-tentu-q09
---

## Problem

Selesaikan integral tentu berikut dengan definisi intergal:

$$\int_0^5 (x+1)\,dx$$

## Hint

Partition $[0,5]$ into $n$ equal parts and use right endpoints, then take the limit of the Riemann sum.

## Solution

With $\Delta x = \frac{5}{n}$ and $\bar{x}_i = x_i = \frac{5i}{n}$,

$$R_n = \sum_{i=1}^{n}\left(\frac{5i}{n} + 1\right)\frac{5}{n} = \frac{25}{n^2}\sum_{i=1}^{n} i + \frac{5}{n}\sum_{i=1}^{n} 1 = \frac{25}{n^2}\cdot\frac{n(n+1)}{2} + 5 = \frac{25}{2}\cdot\frac{n+1}{n} + 5.$$

Taking $n \to \infty$,

$$\int_0^5 (x+1)\,dx = \frac{25}{2} + 5 = \boxed{\frac{35}{2}}.$$
