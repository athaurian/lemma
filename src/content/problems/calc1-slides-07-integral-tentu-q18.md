---
id: calc1-slides-07-integral-tentu-q18
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 07 Integral Tentu
paper_slug: calc1-slides-07-integral-tentu
question_number: 18
question_label: Latihan 1
points: null
language: id
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-07-integral-tentu-q18.py
source_files:
- calc_01/slides/07_integral_tentu.pdf (p. 55)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-slides-07-integral-tentu-q19
also_appeared_in:
- calc1-slides-07-integral-tentu-q19
- calc1-slides-07-integral-tentu-q17
---

## Problem

Carilah semua nilai $c$ yang memenuhi Teorema Nilai Rataan untuk integral fungsi $f(x) = \dfrac{1}{(x+1)^2}$ pada interval $[0,2]$.

## Hint

Compute the average value first, then solve $\frac{1}{(c+1)^2} = f_{\text{avg}}$ and keep only the solutions in $[0,2]$.

## Solution

The average value is

$$\frac{1}{2}\int_0^2 \frac{1}{(x+1)^2}\,dx = \frac{1}{2}\left[-\frac{1}{x+1}\right]_0^2 = \frac{1}{2}\left(-\frac{1}{3} + 1\right) = \frac{1}{3}.$$

We need $c \in [0,2]$ with

$$\frac{1}{(c+1)^2} = \frac{1}{3},$$

so $(c+1)^2 = 3$ and $c = -1 \pm \sqrt{3}$. Only

$$c = \boxed{\sqrt{3} - 1} \approx 0{,}732$$

lies in $[0,2]$ (the other solution is negative).
