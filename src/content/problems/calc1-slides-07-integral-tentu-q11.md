---
id: calc1-slides-07-integral-tentu-q11
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 07 Integral Tentu
paper_slug: calc1-slides-07-integral-tentu
question_number: 11
question_label: Contoh 1
points: null
language: id
topics:
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-07-integral-tentu-q11.py
source_files:
- calc_01/slides/07_integral_tentu.pdf (p. 32)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-slides-07-integral-tentu-q12
also_appeared_in:
- calc1-slides-07-integral-tentu-q12
---

## Problem

Carilah $\dfrac{d}{dx}\int_1^x t^3\,dt$.

## Hint

The first Fundamental Theorem of Calculus differentiates an integral at its upper limit. Here the upper limit is $x$ itself.

## Solution

The integrand $f(t) = t^3$ is continuous, so by the first Fundamental Theorem of Calculus,

$$\frac{d}{dx}\int_1^x t^3\,dt = \boxed{x^3}.$$
