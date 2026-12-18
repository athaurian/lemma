---
id: calc1-slides-07-integral-tentu-q10
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 07 Integral Tentu
paper_slug: calc1-slides-07-integral-tentu
question_number: 10
question_label: Latihan 3
points: null
language: id
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-07-integral-tentu-q10.py
source_files:
- calc_01/slides/07_integral_tentu.pdf (p. 26)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-slides-07-integral-tentu-q09
- calc1-slides-07-integral-tentu-q08
---

## Problem

Selesaikan integral tentu berikut dengan definisi intergal:

$$\int_{-2}^{1} (3x^2+2)\,dx$$

## Hint

Partition $[-2,1]$ into $n$ equal parts and use right endpoints. Expand the square before summing.

## Solution

With $\Delta x = \frac{3}{n}$ and $\bar{x}_i = x_i = -2 + \frac{3i}{n}$,

$$R_n = \sum_{i=1}^{n}\left(3\left(-2 + \frac{3i}{n}\right)^2 + 2\right)\frac{3}{n} = \frac{3}{n}\sum_{i=1}^{n}\left(14 - \frac{36i}{n} + \frac{27i^2}{n^2}\right).$$

Using the standard sums,

$$R_n = \frac{3}{n}\left(14n - \frac{36}{n}\cdot\frac{n(n+1)}{2} + \frac{27}{n^2}\cdot\frac{n(n+1)(2n+1)}{6}\right) = 42 - 54\frac{n+1}{n} + \frac{27}{2}\cdot\frac{(n+1)(2n+1)}{n^2}.$$

As $n \to \infty$,

$$\int_{-2}^{1} (3x^2+2)\,dx = 42 - 54 + 27 = \boxed{15}.$$
