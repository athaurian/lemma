---
id: calc1-slides-05-integral-tak-tentu-q12
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 05 Integral Tak Tentu
paper_slug: calc1-slides-05-integral-tak-tentu
question_number: 12
question_label: Latihan 7
points: null
language: id
topics:
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-05-integral-tak-tentu-q12.py
source_files:
- calc_01/slides/05_integral_tak_tentu.pdf (p. 18)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-slides-05-integral-tak-tentu-q11
---

## Problem

Selesaikan integral tak tentu berikut:

$$\int \left(u^2 + 7\right)^{-1} du$$

## Hint

Write the integrand as $\dfrac{1}{u^2 + 7}$ and match it to the standard arctangent form $\int \dfrac{dx}{x^2 + a^2} = \dfrac{1}{a}\arctan\dfrac{x}{a} + C$ with $a = \sqrt{7}$.

## Solution

Since $\left(u^2 + 7\right)^{-1} = \dfrac{1}{u^2 + 7}$, the integrand has the arctangent form with $a = \sqrt{7}$:

$$\int \frac{du}{u^2 + 7} = \boxed{\frac{1}{\sqrt{7}}\arctan\frac{u}{\sqrt{7}} + C}.$$

Differentiating confirms the answer: $\dfrac{d}{du}\left(\dfrac{1}{\sqrt{7}}\arctan\dfrac{u}{\sqrt{7}}\right) = \dfrac{1}{\sqrt{7}}\cdot\dfrac{1/\sqrt{7}}{1 + u^2/7} = \dfrac{1}{u^2 + 7}$.
