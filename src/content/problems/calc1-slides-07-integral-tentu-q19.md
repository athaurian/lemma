---
id: calc1-slides-07-integral-tentu-q19
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 07 Integral Tentu
paper_slug: calc1-slides-07-integral-tentu
question_number: 19
question_label: Latihan 2
points: null
language: id
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-07-integral-tentu-q19.py
source_files:
- calc_01/slides/07_integral_tentu.pdf (p. 55)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-slides-07-integral-tentu-q18
- calc1-slides-07-integral-tentu-q17
---

## Problem

Carilah semua nilai $c$ yang memenuhi Teorema Nilai Rataan untuk integral fungsi $f(x) = \cos 2x$ pada interval $[0, \pi]$.

## Hint

The average value of $\cos 2x$ over a full half-period is zero, so you need all $c \in [0,\pi]$ with $\cos 2c = 0$.

## Solution

The average value is

$$\frac{1}{\pi}\int_0^{\pi} \cos 2x\,dx = \frac{1}{\pi}\left[\frac{\sin 2x}{2}\right]_0^{\pi} = 0.$$

We need $c \in [0,\pi]$ with $\cos 2c = 0$, that is $2c = \frac{\pi}{2} + k\pi$. Inside the interval the solutions are

$$\boxed{c = \frac{\pi}{4} \quad \text{and} \quad c = \frac{3\pi}{4}}.$$
