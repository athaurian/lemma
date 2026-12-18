---
id: calc1-slides-07-integral-tentu-q17
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 07 Integral Tentu
paper_slug: calc1-slides-07-integral-tentu
question_number: 17
question_label: Contoh Soal
points: null
language: id
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-07-integral-tentu-q17.py
source_files:
- calc_01/slides/07_integral_tentu.pdf (p. 49)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-slides-07-integral-tentu-q19
also_appeared_in:
- calc1-slides-07-integral-tentu-q19
- calc1-slides-07-integral-tentu-q18
---

## Problem

Carilah semua nilai $c$ yang memenuhi Teorema Nilai Rataan untuk integral fungsi $f(x) = x^2$ pada interval $[-3, 3]$.

## Hint

First compute the average value of $f$ on the interval. The mean value theorem for integrals guarantees a $c$ with $f(c)$ equal to that average.

## Solution

The average value of $f(x) = x^2$ on $[-3,3]$ is

$$\frac{1}{3-(-3)}\int_{-3}^{3} x^2\,dx = \frac{1}{6}\left[\frac{x^3}{3}\right]_{-3}^{3} = \frac{1}{6}\left(9 - (-9)\right) = 3.$$

The mean value theorem for integrals promises at least one $c \in [-3,3]$ with $f(c) = 3$, that is $c^2 = 3$. The solutions are

$$\boxed{c = -\sqrt{3} \quad \text{and} \quad c = \sqrt{3}},$$

and both lie in $[-3,3]$. The graph of $f$ shows the two points where the parabola crosses the average height.
